import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { TASK_PRIORITY_OPTIONS, TASK_STATUS_OPTIONS } from './taskConfig'

const emptyTask = {
  title: '',
  description: '',
  courseId: '',
  dueDate: '',
  priority: '',
  status: '',
}

// UI-level validation. Every rule is here, in one place.
function validate(values) {
  const errors = {}
  if (values.title.trim().length < 3) {
    errors.title = 'Title must be at least 3 characters.'
  }
  if (!values.courseId) errors.courseId = 'Please choose a course.'
  if (!values.dueDate) errors.dueDate = 'Please choose a due date.'
  if (!values.priority) errors.priority = 'Please choose a priority.'
  if (!values.status) errors.status = 'Please choose a status.'
  return errors
}

// Keeps a current value selectable even if it is not in the standard list,
// so opening an existing task never silently changes its value.
function withCurrent(options, current) {
  return current && !options.includes(current) ? [...options, current] : options
}

// Shared by Create and Edit. The parent turns the values into the request
// body (see buildTaskPayload in taskConfig.js).
function TaskForm({
  initialValues = emptyTask,
  courses = [],
  submitLabel,
  cancelTo,
  onSubmit,
}) {
  const [values, setValues] = useState({ ...emptyTask, ...initialValues })
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')

  const titleRef = useRef(null)

  // Auto-focus the Title field when the form opens (create and edit).
  useEffect(() => {
    titleRef.current?.focus()
  }, [])

  const courseOptions = courses.map((course) => ({
    value: String(course.id),
    label: course.name || String(course.id),
  }))
  if (values.courseId && !courseOptions.some((o) => o.value === values.courseId)) {
    courseOptions.push({
      value: values.courseId,
      label: `Course ${values.courseId}`,
    })
  }

  const statusOptions = withCurrent(TASK_STATUS_OPTIONS, values.status)
  const priorityOptions = withCurrent(TASK_PRIORITY_OPTIONS, values.priority)

  function handleChange(event) {
    const { name, value } = event.target
    setValues((current) => ({ ...current, [name]: value }))
    setErrors((current) => ({ ...current, [name]: undefined }))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    const newErrors = validate(values)
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    setSubmitting(true)
    setSubmitError('')
    try {
      await onSubmit(values)
    } catch (error) {
      const apiMessage = error.response?.data?.error
      setSubmitError(
        apiMessage || 'Something went wrong while saving. Please try again.',
      )
      setSubmitting(false)
    }
  }

  return (
    <form className="course-form task-form" noValidate onSubmit={handleSubmit}>
      {submitError && (
        <p className="form-alert" role="alert">
          {submitError}
        </p>
      )}

      <label className="form-field">
        <span>Task title</span>
        <input
          aria-invalid={Boolean(errors.title)}
          name="title"
          onChange={handleChange}
          placeholder="e.g. Read chapter 4"
          ref={titleRef}
          value={values.title}
        />
        {errors.title && <small>{errors.title}</small>}
      </label>

      <label className="form-field">
        <span>Description</span>
        <textarea
          name="description"
          onChange={handleChange}
          placeholder="What does this task involve?"
          rows={4}
          value={values.description}
        />
      </label>

      <div className="task-form-grid">
        <label className="form-field">
          <span>Course</span>
          <select
            aria-invalid={Boolean(errors.courseId)}
            name="courseId"
            onChange={handleChange}
            value={values.courseId}
          >
            <option value="">Choose a course</option>
            {courseOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          {errors.courseId && <small>{errors.courseId}</small>}
          {courses.length === 0 && (
            <small className="task-form-hint">No courses loaded yet.</small>
          )}
        </label>

        <label className="form-field">
          <span>Due date</span>
          <input
            aria-invalid={Boolean(errors.dueDate)}
            name="dueDate"
            onChange={handleChange}
            type="date"
            value={values.dueDate}
          />
          {errors.dueDate && <small>{errors.dueDate}</small>}
        </label>
      </div>

      <div className="task-form-grid">
        <label className="form-field">
          <span>Priority</span>
          <select
            aria-invalid={Boolean(errors.priority)}
            name="priority"
            onChange={handleChange}
            value={values.priority}
          >
            <option value="">Choose a priority</option>
            {priorityOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          {errors.priority && <small>{errors.priority}</small>}
        </label>

        <label className="form-field">
          <span>Status</span>
          <select
            aria-invalid={Boolean(errors.status)}
            name="status"
            onChange={handleChange}
            value={values.status}
          >
            <option value="">Choose a status</option>
            {statusOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          {errors.status && <small>{errors.status}</small>}
        </label>
      </div>

      <div className="form-actions">
        <Link className="secondary-button" to={cancelTo}>
          Cancel
        </Link>
        <button className="primary-button" disabled={submitting} type="submit">
          {submitting ? 'Saving...' : submitLabel}
        </button>
      </div>
    </form>
  )
}

export default TaskForm
