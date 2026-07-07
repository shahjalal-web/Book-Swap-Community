import { Link } from 'react-router-dom'
import { EmptyState } from './EmptyState'

export function NotFoundState() {
  return (
    <div className="container main-content">
      <EmptyState
        title="We couldn't find that page"
        description="The page you're looking for may have moved. Head back to Browse to keep exploring available books."
        action={
          <Link to="/books" className="btn btn--primary">
            Browse available books
          </Link>
        }
      />
    </div>
  )
}
