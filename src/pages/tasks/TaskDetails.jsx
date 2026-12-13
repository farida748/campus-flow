import { useEffect, useRef, useState } from 'react'
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import { getCourses } from '../../api/courses'
import { deleteTask, getTask } from '../../api/tasks'
import ConfirmModal from '../../components/ConfirmModal'
import TaskBadge from '../../components/tasks/TaskBadge'
import {
  formatDueDate,
  getCourseName,
  getPriorityText,
  getStatusText,
} from '../../components/tasks/taskConfig'
import '../../styles/courses.css'
import '../../styles/tasks.css'

function TaskDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const location = useLocation()
  const successMessage = location.state?.message

  const [task, setTask] = useState(null)
  const [courseNames, setCourseNames] = useState({})
  const [status, setStatus] = useState('loading')
  const [reloadKey, setReloadKey] = useState(0)
  const [showDelete, setShowDelete] = useState(false)
  const [deleting, setDeleting] = useState(false)
  const [deleteError, setDeleteError] = useState('')

  // Returns focus to the Delete button after the modal closes without deleting.
  const deleteButtonRef = useRef(null)
  const deleteWasOpenRef = useRef(false)

  useEffect(() => {
    const controller = new AbortController()

    async function fetchTask() {
      setStatus('loading')
      try {
        const [data, courses] = await Promise.all([
          getTask(id, controller.signal),
          getCourses(controller.signal).catch(() => []),
        ])
        if (controller.signal.aborted) return

        const names = {}
        courses.forEach((course) => {
          names[String(course.id)] = course.name
        })
        setTask(data)
        setCourseNames(names)
        setStatus('success')
      } catch (error) {
        if (controller.signal.aborted) return
        setStatus(error.response?.status === 404 ? 'not-found' : 'error')
      }
    }

    fetchTask()

    return () => controller.abort()
  }, [id, reloadKey])

  useEffect(() => {
    if (showDelete) {
      deleteWasOpenRef.current = true
      return
    }
    if (deleteWasOpenRef.current) {
      deleteWasOpenRef.current = false
      deleteButtonRef.current?.focus()
    }
  }, [showDelete])

  async function handleDelete() {
    setDeleting(true)
    setDeleteError('')
    try {
      await deleteTask(id)
      navigate('/tasks', { state: { message: 'Task deleted successfully.' } })
    } catch {
      setDeleting(false)
      setShowDelete(false)
      setDeleteError('Could not delete this task. Please try again.')
    }
  }

  const backLink = (
    <Link className="course-back-link" to="/tasks">
      ← Back to tasks
    </Link>
  )

  if (status === 'loading') {
    return (
      <section className="courses-page task-page" aria-live="polite">
        <div className="courses-state">
          <span className="courses-spinner" />
          <p>Loading task...</p>
        </div>
      </section>
    )
  }

  if (status === 'not-found') {
    return (
      <section className="courses-page task-page">
        {backLink}
        <div className="courses-state" role="alert">
          <span className="courses-error-symbol">?</span>
          <h1>Task not found</h1>
          <p>This task does not exist or was deleted.</p>
        </div>
      </section>
    )
  }

  if (status === 'error') {
    return (
      <section className="courses-page task-page">
        {backLink}
        <div className="courses-state" role="alert">
          <span className="courses-error-symbol">!</span>
          <h1>Task unavailable</h1>
          <p>We could not load this task. Please try again.</p>
          <button
            className="primary-button"
            onClick={() => setReloadKey((key) => key + 1)}
            type="button"
          >
            Try again
          </button>
        </div>
      </section>
    )
  }

  const statusText = getStatusText(task) || 'Not set'
  const priorityText = getPriorityText(task) || 'Not set'

  return (
    <section className="courses-page task-page">
      {backLink}

      {successMessage && (
        <p className="form-success" role="status">
          {successMessage}
        </p>
      )}
      {deleteError && (
        <p className="form-alert" role="alert">
          {deleteError}
        </p>
      )}

      <article className="course-details task-details">
        <div className="course-details-top">
          <div className="task-details-badges">
            <TaskBadge kind="priority" value={priorityText} />
            <TaskBadge kind="status" value={statusText} />
          </div>
          <div className="course-details-actions">
            <Link className="secondary-button" to={`/tasks/${id}/edit`}>
              Edit
            </Link>
            <button
              className="danger-button"
              onClick={() => setShowDelete(true)}
              ref={deleteButtonRef}
              type="button"
            >
              Delete
            </button>
          </div>
        </div>

        <h1>{task.title || 'Untitled task'}</h1>
        <p className="course-instructor">
          {getCourseName(task, courseNames)}
        </p>

        <div className="course-details-section">
          <h2>Description</h2>
          <p className="task-details-description">
            {task.description || 'No description yet.'}
          </p>
        </div>

        <dl className="course-details-meta">
          <div>
            <dt>Due date</dt>
            <dd>{formatDueDate(task.dueDate)}</dd>
          </div>
          <div>
            <dt>Status</dt>
            <dd>{statusText}</dd>
          </div>
          <div>
            <dt>Priority</dt>
            <dd>{priorityText}</dd>
          </div>
        </dl>
      </article>

      <ConfirmModal
        busy={deleting}
        confirmLabel="Delete task"
        message={`"${task.title || 'This task'}" will be removed permanently. This cannot be undone.`}
        onCancel={() => setShowDelete(false)}
        onConfirm={handleDelete}
        open={showDelete}
        title="Delete this task?"
      />
    </section>
  )
}

export default TaskDetails
