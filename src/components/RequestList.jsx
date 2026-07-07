import { Link } from 'react-router-dom'
import { RequestStatusBadge } from './Badge'
import { formatDate } from '../utils/dates'
import './RequestList.css'

export function RequestList({ items }) {
  return (
    <ul className="request-list">
      {items.map(({ request, book, otherUser, otherRoleLabel, actions }) => (
        <li className="request-row" key={request.id}>
          <div className="request-row__field request-row__field--book">
            <span className="request-row__label">Book</span>
            <span className="request-row__value">
              {book ? <Link to={`/books/${book.id}`}>{book.title}</Link> : 'Listing removed'}
            </span>
          </div>
          <div className="request-row__field">
            <span className="request-row__label">{otherRoleLabel}</span>
            <span className="request-row__value">{otherUser ? otherUser.name : 'Unknown member'}</span>
          </div>
          <div className="request-row__field">
            <span className="request-row__label">Location</span>
            <span className="request-row__value">{book ? book.location : '—'}</span>
          </div>
          <div className="request-row__field">
            <span className="request-row__label">Date</span>
            <span className="request-row__value">{formatDate(request.updatedOn)}</span>
          </div>
          <div className="request-row__field">
            <span className="request-row__label">Status</span>
            <span className="request-row__value">
              <RequestStatusBadge status={request.status} />
            </span>
          </div>
          {actions && (
            <div className="request-row__field request-row__field--actions">
              <span className="request-row__label">Actions</span>
              <span className="request-row__value request-row__actions">{actions}</span>
            </div>
          )}
        </li>
      ))}
    </ul>
  )
}
