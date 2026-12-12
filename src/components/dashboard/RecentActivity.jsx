function formatUpdated(date) {
  if (!date) return 'Recently updated'

  return new Intl.DateTimeFormat('en', {
    day: 'numeric',
    month: 'short',
    hour: 'numeric',
    minute: '2-digit',
  }).format(new Date(date))
}

function normalizeStatus(status) {
  if (Array.isArray(status)) {
    return status.join(' / ')
  }
  return typeof status === 'string' ? status : 'Status not set'
}

function RecentActivity({ tasks }) {
  const recent = [...tasks]
    .sort((a, b) =>
      (b.updatedAt || '').localeCompare(a.updatedAt || ''),
    )
    .slice(0, 5)

  return (
    <section className="dashboard-panel activity-panel">
      <div className="panel-heading">
        <div>
          <p className="panel-kicker">Latest updates</p>
          <h2>Recently updated tasks</h2>
        </div>
        <span>{recent.length} shown</span>
      </div>

      {recent.length === 0 ? (
        <p className="empty-state">No recent task activity.</p>
      ) : (
        <div className="activity-list">
          {recent.map((task) => (
            <article className="activity-item" key={task.id}>
              <span className="activity-marker" />
              <div>
                <h3>{task.title || 'Untitled task'}</h3>
                <p>
                  {task.courseId?.name || 'Unlisted course'} ·{' '}
                  {formatUpdated(task.updatedAt)}
                </p>
              </div>
              <span className="activity-status">
                {normalizeStatus(task.status)}
              </span>
            </article>
          ))}
        </div>
      )}
    </section>
  )
}

export default RecentActivity
