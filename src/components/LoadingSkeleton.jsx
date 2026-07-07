import './LoadingSkeleton.css'

export function LoadingSkeleton({ count = 6, variant = 'card' }) {
  return (
    <div className={`skeleton-grid skeleton-grid--${variant}`} role="status" aria-label="Loading content">
      {Array.from({ length: count }).map((_, index) => (
        <div key={index} className={`skeleton skeleton--${variant}`} aria-hidden="true" />
      ))}
      <span className="visually-hidden">Loading…</span>
    </div>
  )
}
