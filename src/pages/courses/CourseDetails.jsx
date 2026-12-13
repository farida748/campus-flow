import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import { deleteCourse, getCourse } from '../../api/courses'
import ConfirmModal from '../../components/ConfirmModal'
import '../../styles/courses.css'

function formatDate(value) {
  if (!value) return '-'
  return new Date(value).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

function CourseDetails() {
  // :id comes from the route "courses/:id" in router.jsx
  const { id } = useParams()
  const [course, setCourse] = useState(null)
  const [status, setStatus] = useState('loading') // 'loading' | 'error' | 'not-found' | 'success'
  const [reloadKey, setReloadKey] = useState(0)
  const [showDelete, setShowDelete] = useState(false)
  const [deleting, setDeleting] = useState(false)
  const [deleteError, setDeleteError] = useState('')
  const navigate = useNavigate()
  // Success message sent by the create/edit pages through navigate(..., { state })
  const location = useLocation()
  const successMessage = location.state?.message

  useEffect(() => {
    const controller = new AbortController()

    async function fetchCourse() {
      setStatus('loading')
      try {
        const data = await getCourse(id, controller.signal)
        setCourse(data)
        setStatus('success')
      } catch (error) {
        if (controller.signal.aborted) return
        // 404 means the id does not exist, anything else is a real error
        setStatus(error.response?.status === 404 ? 'not-found' : 'error')
      }
    }

    fetchCourse()

    // Cancel the request if the user leaves the page or the id changes
    return () => controller.abort()
  }, [id, reloadKey])

  async function handleDelete() {
    setDeleting(true)
    setDeleteError('')
    try {
      await deleteCourse(id)
      navigate('/courses', { state: { message: 'Course deleted successfully.' } })
    } catch {
      setDeleting(false)
      setShowDelete(false)
      setDeleteError('Could not delete this course. Please try again.')
    }
  }

  const backLink = (
    <Link className="course-back-link" to="/courses">
      ← Back to courses
    </Link>
  )

  if (status === 'loading') {
    return (
      <section className="courses-page" aria-live="polite">
        <div className="courses-state">
          <span className="courses-spinner" />
          <p>Loading course...</p>
        </div>
      </section>
    )
  }

  if (status === 'not-found') {
    return (
      <section className="courses-page">
        {backLink}
        <div className="courses-state" role="alert">
          <span className="courses-error-symbol">?</span>
          <h1>Course not found</h1>
          <p>This course does not exist or was deleted.</p>
        </div>
      </section>
    )
  }

  if (status === 'error') {
    return (
      <section className="courses-page">
        {backLink}
        <div className="courses-state" role="alert">
          <span className="courses-error-symbol">!</span>
          <h1>Course unavailable</h1>
          <p>We could not load this course. Please try again.</p>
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

  return (
    <section className="courses-page">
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

      <article className="course-details">
        <div className="course-details-top">
          <span className="course-code">{course.code}</span>
          <div className="course-details-actions">
            <Link className="secondary-button" to={`/courses/${id}/edit`}>
              Edit
            </Link>
            <button className="danger-button" onClick={() => setShowDelete(true)} type="button">
              Delete
            </button>
          </div>
        </div>
        <h1>{course.name}</h1>
        <p className="course-instructor">{course.instructor}</p>

        <div className="course-details-section">
          <h2>Description</h2>
          <p>{course.description || 'No description yet.'}</p>
        </div>

        <dl className="course-details-meta">
          <div>
            <dt>Created</dt>
            <dd>{formatDate(course.createdAt)}</dd>
          </div>
          <div>
            <dt>Last updated</dt>
            <dd>{formatDate(course.updatedAt)}</dd>
          </div>
        </dl>
      </article>

      <ConfirmModal
        busy={deleting}
        confirmLabel="Delete course"
        message={`"${course.name}" will be removed permanently. This cannot be undone.`}
        onCancel={() => setShowDelete(false)}
        onConfirm={handleDelete}
        open={showDelete}
        title="Delete this course?"
      />
    </section>
  )
}

export default CourseDetails
