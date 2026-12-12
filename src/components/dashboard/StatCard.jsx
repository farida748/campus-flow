import Icon from '../Icon'

function StatCard({ icon, label, value, note, tone = 'neutral' }) {
  return (
    <article className={`stat-card stat-card-${tone}`}>
      <span className="stat-card-icon">
        <Icon name={icon} size={21} />
      </span>
      <div>
        <p>{label}</p>
        <strong>{value}</strong>
        <small>{note}</small>
      </div>
    </article>
  )
}

export default StatCard
