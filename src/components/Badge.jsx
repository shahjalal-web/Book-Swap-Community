import './Badge.css'

const BOOK_STATUS_TONE = {
  Available: 'success',
  Reserved: 'warning',
  Exchanged: 'neutral',
}

const REQUEST_STATUS_TONE = {
  Pending: 'warning',
  Accepted: 'success',
  Rejected: 'danger',
  Cancelled: 'neutral',
  Completed: 'info',
}

export function BookStatusBadge({ status }) {
  return <span className={`badge badge--${BOOK_STATUS_TONE[status] || 'neutral'}`}>{status}</span>
}

export function RequestStatusBadge({ status }) {
  return <span className={`badge badge--${REQUEST_STATUS_TONE[status] || 'neutral'}`}>{status}</span>
}
