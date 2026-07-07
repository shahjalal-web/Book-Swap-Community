import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { PageHeading } from '../components/PageHeading'
import { RequestList } from '../components/RequestList'
import { EmptyState } from '../components/EmptyState'
import './RequestHistoryPage.css'

const STATUS_OPTIONS = ['All', 'Completed', 'Rejected', 'Cancelled']

export function RequestHistoryPage() {
  const { currentUser, requests, getBookById, getUserById } = useApp()
  const [statusFilter, setStatusFilter] = useState('All')

  const history = requests
    .filter((request) => request.requesterId === currentUser.id || request.ownerId === currentUser.id)
    .filter((request) => ['Rejected', 'Cancelled', 'Completed'].includes(request.status))
    .filter((request) => statusFilter === 'All' || request.status === statusFilter)
    .sort((a, b) => new Date(b.updatedOn) - new Date(a.updatedOn))
    .map((request) => {
      const isRequester = request.requesterId === currentUser.id
      return {
        request,
        book: getBookById(request.bookId),
        otherUser: getUserById(isRequester ? request.ownerId : request.requesterId),
        otherRoleLabel: isRequester ? 'Owner' : 'Requester',
        actions: null,
      }
    })

  return (
    <div className="container">
      <PageHeading
        title="Request history"
        description="Completed, rejected, and cancelled exchanges stay here for reference."
        actions={
          <Link to="/requests" className="btn btn--secondary">
            Back to active requests
          </Link>
        }
      />

      <div className="history-filter">
        <label htmlFor="history-status">Status</label>
        <select id="history-status" value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)}>
          {STATUS_OPTIONS.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </div>

      {history.length === 0 ? (
        <EmptyState title="No history yet" description="Closed requests will appear here once they are rejected, cancelled, or completed." />
      ) : (
        <RequestList items={history} />
      )}
    </div>
  )
}
