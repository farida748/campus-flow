import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getTasksByCourse } from '../../api/tasks'


function toText(value) {
  if (Array.isArray(value)) return value.join(' / ')
  return value || 'Not set'
}

function formatDate(value) {
  if (!value) return 'No due date'
  return new Date(value).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

function CourseTasks({ courseId }) {
  const [tasks, setTasks] = useState([])
  const [status, setStatus] = useState('loading')
  const [reloadKey, setReloadKey] = useState(0)

  useEffect(() => {
    const controller = new AbortController()

    async function fetchTasks() {
      setStatus('loading')
      try {
        const data = await getTasksByCourse(courseId, controller.signal)
        setTasks(data)
        setStatus('success')
      } catch {
        if (controller.signal.aborted) return
        setStatus('error')
      }
    }

    fetchTasks()

    return () => controller.abort()
  }, [courseId, reloadKey])

  return (
    <section className="course-tasks" aria-live="polite">
      <div className="course-tasks-header">
        <h2>Tasks for this course</h2>
        {status === 'success' && <span>{tasks.length} {tasks.length === 1 ? 'task' : 'tasks'}</span>}
      </div>

      {status === 'loading' && <p className="course-tasks-note">Loading tasks...</p>}

      {status === 'error' && (
        <div className="course-tasks-note" role="alert">
          <p>Could not load the tasks.</p>
          <button
            className="secondary-button"
            onClick={() => setReloadKey((key) => key + 1)}
            type="button"
          >
            Try again
          </button>
        </div>
      )}

      {status === 'success' && tasks.length === 0 && (
        <p className="course-tasks-note">No tasks for this course yet.</p>
      )}

      {status === 'success' && tasks.length > 0 && (
        <ul className="course-tasks-list">
          {tasks.map((task) => (
            <li key={task.id}>
              <Link className="course-task-item" to={`/tasks/${task.id}`}>
                <strong>{task.title || 'Untitled task'}</strong>
                <span className="course-task-tag">{toText(task.status)}</span>
                <span className="course-task-tag">{toText(task.priority)}</span>
                <span className="course-task-date">{formatDate(task.dueDate)}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

export default CourseTasks
