import Icon from '../Icon'

function formatDate(date) {
  return new Intl.DateTimeFormat('en', {
    day: 'numeric',
    month: 'short',
  }).format(new Date(`${date}T00:00:00`))
}

function normalizePriority(priority) {
  if (Array.isArray(priority)) {
    return priority.join(' / ')
  }
  return typeof priority === 'string' ? priority : 'Not set'
}

function UpcomingDeadlines({ tasks }) {
  const today = new Date().toISOString().slice(0, 10)
  const upcoming = tasks
    .filter((task) => task.dueDate && task.dueDate >= today)
    .sort((a, b) => taskDate(a).localeCompare(taskDate(b)))
    .slice(0, 5)

  function taskDate(task) {
    return task.dueDate
  }

  return (
    <section className="dashboard-panel deadlines-panel">
      <div className="panel-heading">
        <div>
          <p className="panel-kicker">Plan ahead</p>
          <h2>Upcoming deadlines</h2>
        </div>
        <span className="panel-icon">
          <Icon name="calendar" size={19} />
        </span>
      </div>

      {upcoming.length === 0 ? (
        <p className="empty-state">No upcoming deadlines.</p>
      ) : (
        <div className="task-list">
          {upcoming.map((task) => (
            <article className="task-list-item" key={task.id}>
              <span className="task-date">{formatDate(task.dueDate)}</span>
              <div>
                <h3>{task.title || 'Untitled task'}</h3>
                <p>{task.courseId?.name || 'Unlisted course'}</p>
              </div>
              <span className="priority-label">
                {normalizePriority(task.priority)}
              </span>
            </article>
          ))}
        </div>
      )}
    </section>
  )
}

export default UpcomingDeadlines
