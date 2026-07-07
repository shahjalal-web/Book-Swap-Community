import { useMemo, useState } from 'react'
import { useApp } from '../context/AppContext'
import { useSimulatedLoading } from '../hooks/useSimulatedLoading'
import { PageHeading } from '../components/PageHeading'
import { ActivityItem } from '../components/ActivityItem'
import { EmptyState } from '../components/EmptyState'
import { LoadingSkeleton } from '../components/LoadingSkeleton'
import './CommunityPage.css'

const FILTERS = [
  { key: 'all', label: 'All activity' },
  { key: 'listing', label: 'New listings' },
  { key: 'exchange', label: 'Exchanges' },
  { key: 'milestone', label: 'Milestones' },
]

export function CommunityPage() {
  const { activity, getUserById } = useApp()
  const loading = useSimulatedLoading()
  const [filter, setFilter] = useState('all')

  const items = useMemo(() => {
    const sorted = [...activity].sort((a, b) => new Date(b.occurredOn) - new Date(a.occurredOn))
    return filter === 'all' ? sorted : sorted.filter((item) => item.type === filter)
  }, [activity, filter])

  return (
    <div className="container">
      <PageHeading title="Community activity" description="See what readers nearby are listing, exchanging, and celebrating." />

      <div className="community-filters" role="group" aria-label="Filter activity">
        {FILTERS.map((option) => (
          <button
            key={option.key}
            type="button"
            className={`community-filters__button${filter === option.key ? ' community-filters__button--active' : ''}`}
            aria-pressed={filter === option.key}
            onClick={() => setFilter(option.key)}
          >
            {option.label}
          </button>
        ))}
      </div>

      {loading ? (
        <LoadingSkeleton count={6} variant="list" />
      ) : items.length === 0 ? (
        <EmptyState title="No activity yet" description="Check back after readers add books or complete exchanges." />
      ) : (
        <ul className="activity-list">
          {items.map((item) => (
            <ActivityItem key={item.id} activity={item} user={getUserById(item.userId)} />
          ))}
        </ul>
      )}
    </div>
  )
}
