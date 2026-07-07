import { GENRES, AVAILABILITIES } from '../utils/validators'
import { Button } from './Button'
import './CatalogFilters.css'

const SORT_OPTIONS = ['Newest', 'Title A to Z', 'Author A to Z']

export function CatalogFilters({ genre, availability, location, locationOptions, sort, onChange, onClear }) {
  return (
    <div className="catalog-filters">
      <div className="catalog-filters__group">
        <label htmlFor="filter-genre">Genre</label>
        <select id="filter-genre" value={genre} onChange={(event) => onChange({ genre: event.target.value })}>
          <option value="">All genres</option>
          {GENRES.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </div>

      <div className="catalog-filters__group">
        <label htmlFor="filter-availability">Availability</label>
        <select
          id="filter-availability"
          value={availability}
          onChange={(event) => onChange({ availability: event.target.value })}
        >
          <option value="">All availability</option>
          {AVAILABILITIES.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </div>

      <div className="catalog-filters__group">
        <label htmlFor="filter-location">Location</label>
        <select id="filter-location" value={location} onChange={(event) => onChange({ location: event.target.value })}>
          <option value="">All locations</option>
          {locationOptions.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </div>

      <div className="catalog-filters__group">
        <label htmlFor="filter-sort">Sort by</label>
        <select id="filter-sort" value={sort} onChange={(event) => onChange({ sort: event.target.value })}>
          {SORT_OPTIONS.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </div>

      <Button variant="secondary" onClick={onClear} className="catalog-filters__clear">
        Clear filters
      </Button>
    </div>
  )
}
