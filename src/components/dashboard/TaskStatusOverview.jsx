const STATUS_VALUES = ['To Do', 'In Progress', 'Completed']

function statusClass(status) {
  return status.replaceAll(' ', '-')
}

function getTaskStatus(task) {
  if (typeof task.status === 'string') {
    return task.status
  }

  if (Array.isArray(task.status) && task.status.length === 1) {
    return task.status[0]
  }

  return null
}

function TaskStatusOverview({ tasks }) {
  const counts = STATUS_VALUES.map((status) => ({
    status,
    count: tasks.filter((task) => getTaskStatus(task) === status).length,
  }))

  const maxCount = Math.max(...counts.map((item) => item.count), 1)

  return (
    <section className="dashboard-panel status-panel">
      <div className="panel-heading">
        <div>
          <p className="panel-kicker">Task status</p>
          <h2>Where your work stands</h2>
        </div>
        <span>{tasks.length} tasks</span>
      </div>

      {tasks.length === 0 ? (
        <p className="empty-state">No task status data available.</p>
      ) : (
        <div className="status-breakdown">
          {counts.map((item) => (
            <div className="status-row" key={item.status}>
              <div className="status-row-label">
                <span>
                  <i
                    className={`status-dot status-dot-${statusClass(item.status)}`}
                  />
                  {item.status}
                </span>
                <strong>{item.count}</strong>
              </div>
              <div className="status-bar">
                <span
                  className={`status-bar-fill status-bar-${statusClass(item.status)}`}
                  style={{ width: `${(item.count / maxCount) * 100}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  )
}

export default TaskStatusOverview
