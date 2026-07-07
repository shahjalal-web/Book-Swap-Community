import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { useToast } from '../context/ToastContext'
import { BookStatusBadge } from '../components/Badge'
import { Button } from '../components/Button'
import { RequestDialog } from '../components/RequestDialog'
import { ConfirmDialog } from '../components/ConfirmDialog'
import { NotFoundState } from '../components/NotFoundState'
import { coverUrl, avatarUrl } from '../utils/assets'
import { formatDate } from '../utils/dates'
import './BookDetailPage.css'

export function BookDetailPage() {
  const { bookId } = useParams()
  const navigate = useNavigate()
  const { getBookById, getUserById, currentUser, getRequestEligibility, createRequest, removeBook } = useApp()
  const { addToast } = useToast()

  const [requestOpen, setRequestOpen] = useState(false)
  const [removeOpen, setRemoveOpen] = useState(false)

  const book = getBookById(bookId)
  if (!book) return <NotFoundState />

  const owner = getUserById(book.ownerId)
  const isOwner = currentUser?.id === book.ownerId
  const eligibility = getRequestEligibility(book)
  const imageSrc = book.coverPreview || coverUrl(book.cover)
  const ownerAvatar = owner ? avatarUrl(owner.avatar) : null

  function handleSendRequest(message) {
    const result = createRequest(book.id, message)
    if (!result.ok) {
      addToast(result.error, 'error')
      return
    }
    setRequestOpen(false)
    addToast('Exchange request sent.', 'success')
  }

  function handleRemove() {
    removeBook(book.id)
    setRemoveOpen(false)
    addToast('Book removed from your collection.', 'success')
    navigate('/dashboard')
  }

  return (
    <div className="container book-detail">
      <div className="book-detail__grid">
        <div className="book-detail__cover">
          {imageSrc ? (
            <img src={imageSrc} alt={`Cover of ${book.title}`} />
          ) : (
            <div className="book-detail__cover-placeholder" aria-hidden="true" />
          )}
        </div>

        <div className="book-detail__info">
          <BookStatusBadge status={book.availability} />
          <h1>{book.title}</h1>
          <p className="book-detail__author">by {book.author}</p>

          <dl className="book-detail__meta">
            <div>
              <dt>Genre</dt>
              <dd>{book.genre}</dd>
            </div>
            <div>
              <dt>Condition</dt>
              <dd>{book.condition}</dd>
            </div>
            <div>
              <dt>Exchange location</dt>
              <dd>{book.location}</dd>
            </div>
            <div>
              <dt>Added on</dt>
              <dd>{formatDate(book.addedOn)}</dd>
            </div>
          </dl>

          <h2>Description</h2>
          <p>{book.description}</p>

          {owner && (
            <div className="book-detail__owner">
              {ownerAvatar ? (
                <img src={ownerAvatar} alt="" className="book-detail__owner-avatar" />
              ) : (
                <div className="book-detail__owner-avatar book-detail__owner-avatar--placeholder" aria-hidden="true">
                  {owner.name.charAt(0)}
                </div>
              )}
              <div>
                <p className="book-detail__owner-name">Listed by {owner.name}</p>
                <p className="book-detail__owner-neighborhood">{owner.neighborhood}</p>
              </div>
            </div>
          )}

          <div className="book-detail__actions">
            {isOwner ? (
              <>
                <Link to={`/books/${book.id}/edit`} className="btn btn--secondary">
                  Edit listing
                </Link>
                <Button variant="destructive" onClick={() => setRemoveOpen(true)}>
                  Remove listing
                </Button>
              </>
            ) : (
              <>
                <Button variant="primary" disabled={!eligibility.eligible} onClick={() => setRequestOpen(true)}>
                  Request exchange
                </Button>
                {!eligibility.eligible && <p className="book-detail__eligibility">{eligibility.reason}</p>}
              </>
            )}
          </div>
        </div>
      </div>

      <RequestDialog open={requestOpen} book={book} onClose={() => setRequestOpen(false)} onSubmit={handleSendRequest} />
      <ConfirmDialog
        open={removeOpen}
        title="Remove this listing?"
        description={`This removes "${book.title}" from your collection. This cannot be undone.`}
        confirmLabel="Remove listing"
        onConfirm={handleRemove}
        onClose={() => setRemoveOpen(false)}
      />
    </div>
  )
}
