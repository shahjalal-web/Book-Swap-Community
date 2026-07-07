import { avatarUrl } from '../utils/assets'
import { formatDateTime } from '../utils/dates'
import './ActivityItem.css'

const TYPE_LABEL = {
  listing: 'New listing',
  exchange: 'Exchange',
  milestone: 'Milestone',
}

export function ActivityItem({ activity, user }) {
  const avatar = user ? avatarUrl(user.avatar) : null
  return (
    <li className="activity-item">
      {avatar ? (
        <img src={avatar} alt="" className="activity-item__avatar" />
      ) : (
        <div className="activity-item__avatar activity-item__avatar--placeholder" aria-hidden="true" />
      )}
      <div>
        <p className="activity-item__text">{activity.text}</p>
        <p className="activity-item__meta">
          <span className="activity-item__type">{TYPE_LABEL[activity.type] || activity.type}</span>
          <span aria-hidden="true"> · </span>
          <time dateTime={activity.occurredOn}>{formatDateTime(activity.occurredOn)}</time>
        </p>
      </div>
    </li>
  )
}
