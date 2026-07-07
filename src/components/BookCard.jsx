import { Link } from 'react-router-dom'
import { coverUrl } from '../utils/assets'
import { BookStatusBadge } from './Badge'
import './BookCard.css'

export function BookCard({ book, ownerName }) {
  const imageSrc = book.coverPreview || coverUrl(book.cover)
  return (
    <article className="book-card">
      <Link to={`/books/${book.id}`} className="book-card__cover-link" aria-hidden="true" tabIndex={-1}>
        {imageSrc ? (
          <img src={imageSrc} alt="" className="book-card__cover" />
        ) : (
          <div className="book-card__cover book-card__cover--placeholder" aria-hidden="true" />
        )}
      </Link>
      <div className="book-card__body">
        <BookStatusBadge status={book.availability} />
        <h3 className="book-card__title">
          <Link to={`/books/${book.id}`}>{book.title}</Link>
        </h3>
        <p className="book-card__author">{book.author}</p>
        <dl className="book-card__meta">
          <div>
            <dt className="visually-hidden">Genre</dt>
            <dd>{book.genre}</dd>
          </div>
          <div>
            <dt className="visually-hidden">Condition</dt>
            <dd>{book.condition}</dd>
          </div>
        </dl>
        <p className="book-card__location">
          <span aria-hidden="true">📍</span> {book.location}
        </p>
        {ownerName && <p className="book-card__owner">Owned by {ownerName}</p>}
      </div>
    </article>
  )
}
