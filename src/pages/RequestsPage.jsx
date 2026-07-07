import { Link } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { useToast } from '../context/ToastContext'
import { PageHeading } from '../components/PageHeading'
import { RequestList } from '../components/RequestList'
import { EmptyState } from '../components/EmptyState'
import { Button } from '../components/Button'
import './RequestsPage.css'

export function RequestsPage() {
  const { currentUser, requests, getBookById, getUserById, acceptRequest, rejectRequest, cancelRequest, completeRequest } =
    useApp()
  const { addToast } = useToast()

  const sent = requests.filter(
    (request) => request.requesterId === currentUser.id && ['Pending', 'Accepted'].includes(request.status)
  )
  const received = requests.filter(
    (request) => request.ownerId === currentUser.id && ['Pending', 'Accepted'].includes(request.status)
  )

  function runAction(action, successMessage) {
    const result = action()
    if (result.ok) {
      addToast(successMessage, 'success')
    } else {
      addToast('This action is no longer available.', 'error')
    }
  }

  function toSentItem(request) {
    return {
      request,
      book: getBookById(request.bookId),
      otherUser: getUserById(request.ownerId),
      otherRoleLabel: 'Owner',
      actions:
        request.status === 'Pending' ? (
          <Button variant="secondary" onClick={() => runAction(() => cancelRequest(request.id), 'Request cancelled.')}>
            Cancel request
          </Button>
        ) : null,
    }
  }

  function toReceivedItem(request) {
    return {
      request,
      book: getBookById(request.bookId),
      otherUser: getUserById(request.requesterId),
      otherRoleLabel: 'Requester',
      actions:
        request.status === 'Pending' ? (
          <>
            <Button
              variant="primary"
              onClick={() => runAction(() => acceptRequest(request.id), 'Request accepted and the book is now reserved.')}
            >
              Accept
            </Button>
            <Button
              variant="destructive"
              onClick={() => runAction(() => rejectRequest(request.id), 'Request rejected.')}
            >
              Reject
            </Button>
          </>
        ) : request.status === 'Accepted' ? (
          <Button
            variant="primary"
            onClick={() => runAction(() => completeRequest(request.id), 'Exchange marked as completed.')}
          >
            Mark completed
          </Button>
        ) : null,
    }
  }

  return (
    <div className="container">
      <PageHeading
        title="Requests"
        description="Track exchanges you have asked for and requests waiting on your response."
        actions={
          <Link to="/requests/history" className="btn btn--secondary">
            View history
          </Link>
        }
      />

      <section className="requests-section">
        <h2>Received requests</h2>
        {received.length === 0 ? (
          <EmptyState title="No active received requests" description="Requests from other readers will appear here." />
        ) : (
          <RequestList items={received.map(toReceivedItem)} />
        )}
      </section>

      <section className="requests-section">
        <h2>Sent requests</h2>
        {sent.length === 0 ? (
          <EmptyState
            title="No active sent requests"
            description="Browse the catalog and request a book to see it listed here."
            action={
              <Link to="/books" className="btn btn--secondary">
                Browse books
              </Link>
            }
          />
        ) : (
          <RequestList items={sent.map(toSentItem)} />
        )}
      </section>
    </div>
  )
}
