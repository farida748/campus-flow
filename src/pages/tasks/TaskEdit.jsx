import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { getTask, updateTask } from '../../api/tasks'
import TaskForm from '../../components/tasks/TaskForm'
import useCourseOptions from '../../components/tasks/useCourseOptions'
import {
  buildTaskPayload,
  taskToFormValues,
} from '../../components/tasks/taskConfig'
import '../../styles/courses.css'
import '../../styles/tasks.css'

function TaskEdit() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [task, setTask] = useState(null)
  const [status, setStatus] = useState('loading')
  const { courses, status: coursesStatus } = useCourseOptions()

  useEffect(() => {
    const controller = new AbortController()

    getTask(id, controller.signal)
      .then((data) => {
        setTask(data)
        setStatus('success')
      })
      .catch(() => {
        if (!controller.signal.aborted) setStatus('error')
      })

    return () => controller.abort()
  }, [id])

  async function handleUpdate(values) {
    await updateTask(id, buildTaskPayload(values, task))
    navigate(`/tasks/${id}`, {
      state: { message: 'Task updated successfully.' },
    })
  }

  return (
    <section className="courses-page task-page">
      <Link className="course-back-link" to={`/tasks/${id}`}>
        ← Back to task
      </Link>

      {status === 'loading' && (
        <div className="courses-state" aria-live="polite">
          <span className="courses-spinner" />
          <p>Loading task...</p>
        </div>
      )}

      {status === 'error' && (
        <div className="courses-state" role="alert">
          <span className="courses-error-symbol">!</span>
          <h1>Task unavailable</h1>
          <p>We could not load this task for editing.</p>
        </div>
      )}

      {status === 'success' && (
        <div className="course-details">
          <p className="section-kicker">Edit task</p>
          <h1>{task.title || 'Untitled task'}</h1>
          {coursesStatus === 'error' && (
            <p className="form-alert" role="alert">
              Courses could not be loaded. The current course is still shown.
            </p>
          )}
          <TaskForm
            cancelTo={`/tasks/${id}`}
            courses={courses}
            initialValues={taskToFormValues(task)}
            onSubmit={handleUpdate}
            submitLabel="Save changes"
          />
        </div>
      )}
    </section>
  )
}

export default TaskEdit
