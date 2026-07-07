import './SummaryCard.css'

export function SummaryCard({ label, value }) {
  return (
    <div className="summary-card">
      <p className="summary-card__value">{value}</p>
      <p className="summary-card__label">{label}</p>
    </div>
  )
}
