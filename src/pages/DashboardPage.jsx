import { Link } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { PageHeading } from '../components/PageHeading'
import { SummaryCard } from '../components/SummaryCard'
import './DashboardPage.css'

export function DashboardPage() {
  const { currentUser, dashboardSummary } = useApp()

  return (
    <div className="container">
      <PageHeading
        title="Your BookSwap dashboard"
        description={`Welcome back, ${currentUser.name}. Here is what's happening with your books and requests.`}
        actions={
          <>
            <Link to="/books/new" className="btn btn--primary">
              Add a book
            </Link>
            <Link to="/books" className="btn btn--secondary">
              Browse books
            </Link>
            <Link to="/requests" className="btn btn--secondary">
              Review requests
            </Link>
          </>
        }
      />

      <div className="dashboard-summary">
        <SummaryCard label="My books" value={dashboardSummary.myBooks} />
        <SummaryCard label="Sent requests" value={dashboardSummary.sentRequests} />
        <SummaryCard label="Received requests" value={dashboardSummary.receivedRequests} />
        <SummaryCard label="Completed exchanges" value={dashboardSummary.completedExchanges} />
      </div>
    </div>
  )
}
