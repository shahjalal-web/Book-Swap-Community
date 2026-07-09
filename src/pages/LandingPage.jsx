import { Link } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { BookCard } from '../components/BookCard'
import './LandingPage.css'

const VALUE_PROPS = [
  {
    title: 'Discover nearby books',
    description: 'Search and filter titles already circulating in your neighborhood, with every listing tied to a real meeting point.',
  },
  {
    title: 'Share your shelf',
    description: 'List the books you are ready to pass on with a cover, condition, and exchange location in minutes.',
  },
  {
    title: 'Manage every exchange',
    description: 'Track requests you send and receive, and follow each exchange from pending to completed in one place.',
  },
]

export function LandingPage() {
  const { books, getUserById, currentUser } = useApp()
  const featured = [...books]
    .filter((book) => book.availability === 'Available')
    .sort((a, b) => new Date(b.addedOn) - new Date(a.addedOn))
    .slice(0, 3)

  return (
    <div>
      <section className="hero">
        <div className="container hero__inner">
          <p className="hero__brand-line">Share a shelf. Start a story.</p>
          <h1>Your next great read may already be nearby.</h1>
          <p className="hero__supporting">
            List books you are ready to share, discover titles from other readers, and manage every exchange from one
            calm community space.
          </p>
          <div className="hero__actions">
            <Link to="/books" className="btn btn--primary">
              Browse available books
            </Link>
            {currentUser ? (
              <Link to="/dashboard" className="btn btn--secondary">
                Go to your dashboard
              </Link>
            ) : (
              <Link to="/register" className="btn btn--secondary">
                Create an account
              </Link>
            )}
          </div>
        </div>
      </section>

      <section className="container value-props">
        {VALUE_PROPS.map((item) => (
          <div className="value-props__item" key={item.title}>
            <h2>{item.title}</h2>
            <p>{item.description}</p>
          </div>
        ))}
      </section>

      {featured.length > 0 && (
        <section className="container featured-books">
          <h2>Recently listed</h2>
          <div className="featured-books__grid">
            {featured.map((book) => (
              <BookCard key={book.id} book={book} ownerName={getUserById(book.ownerId)?.name} />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
