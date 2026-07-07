import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { useSimulatedLoading } from '../hooks/useSimulatedLoading'
import { PageHeading } from '../components/PageHeading'
import { SearchBar } from '../components/SearchBar'
import { CatalogFilters } from '../components/CatalogFilters'
import { BookCard } from '../components/BookCard'
import { EmptyState } from '../components/EmptyState'
import { LoadingSkeleton } from '../components/LoadingSkeleton'
import './CatalogPage.css'

const INITIAL_FILTERS = { genre: '', availability: '', location: '', sort: 'Newest' }

export function CatalogPage() {
  const { books, getUserById, currentUser } = useApp()
  const loading = useSimulatedLoading()
  const [search, setSearch] = useState('')
  const [filters, setFilters] = useState(INITIAL_FILTERS)

  const locationOptions = useMemo(
    () => Array.from(new Set(books.map((book) => book.location))).sort(),
    [books]
  )

  const results = useMemo(() => {
    const term = search.trim().toLowerCase()
    let list = books.filter((book) => {
      const matchesSearch =
        !term || book.title.toLowerCase().includes(term) || book.author.toLowerCase().includes(term)
      const matchesGenre = !filters.genre || book.genre === filters.genre
      const matchesAvailability = !filters.availability || book.availability === filters.availability
      const matchesLocation = !filters.location || book.location === filters.location
      return matchesSearch && matchesGenre && matchesAvailability && matchesLocation
    })

    list = [...list].sort((a, b) => {
      if (filters.sort === 'Title A to Z') return a.title.localeCompare(b.title)
      if (filters.sort === 'Author A to Z') return a.author.localeCompare(b.author)
      return new Date(b.addedOn) - new Date(a.addedOn)
    })

    return list
  }, [books, search, filters])

  function handleFilterChange(patch) {
    setFilters((prev) => ({ ...prev, ...patch }))
  }

  function handleClear() {
    setSearch('')
    setFilters(INITIAL_FILTERS)
  }

  return (
    <div className="container">
      <PageHeading
        title="Browse shared books"
        description="Find titles from readers nearby, filter by genre, availability, or location, and sort the list your way."
        actions={
          currentUser && (
            <Link to="/books/new" className="btn btn--primary">
              Add a book
            </Link>
          )
        }
      />

      <div className="catalog-controls">
        <SearchBar value={search} onChange={setSearch} />
      </div>

      <CatalogFilters
        genre={filters.genre}
        availability={filters.availability}
        location={filters.location}
        locationOptions={locationOptions}
        sort={filters.sort}
        onChange={handleFilterChange}
        onClear={handleClear}
      />

      {loading ? (
        <LoadingSkeleton count={8} />
      ) : results.length === 0 ? (
        <EmptyState
          title="No books match the current search and filters."
          description="Try a different search term or clear filters to see every available listing."
          action={
            <button type="button" className="btn btn--secondary" onClick={handleClear}>
              Clear filters
            </button>
          }
        />
      ) : (
        <div className="catalog-grid">
          {results.map((book) => (
            <BookCard key={book.id} book={book} ownerName={getUserById(book.ownerId)?.name} />
          ))}
        </div>
      )}
    </div>
  )
}
