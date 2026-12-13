import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { getCourse, updateCourse } from '../../api/courses'
import CourseForm from '../../components/courses/CourseForm'
import '../../styles/courses.css'

function CourseEdit() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [course, setCourse] = useState(null)
  const [status, setStatus] = useState('loading') // 'loading' | 'error' | 'success'

  // Load the current values first, so the form starts filled in
  useEffect(() => {
    const controller = new AbortController()
    setStatus('loading')
    getCourse(id, controller.signal)
      .then((data) => {
        setCourse(data)
        setStatus('success')
      })
      .catch(() => {
        if (!controller.signal.aborted) setStatus('error')
      })
    return () => controller.abort()
  }, [id])

  async function handleUpdate(values) {
    // PUT replaces the whole record, so we also send the owner (userId)
    // or MockAPI would drop it
    await updateCourse(id, { ...values, userId: course.userId?.id ?? course.userId })
    navigate(`/courses/${id}`, {
      state: { message: 'Course updated successfully.' },
    })
  }

  return (
    <section className="courses-page">
      <Link className="course-back-link" to={`/courses/${id}`}>
        ← Back to course
      </Link>

      {status === 'loading' && (
        <div className="courses-state" aria-live="polite">
          <span className="courses-spinner" />
          <p>Loading course...</p>
        </div>
      )}

      {status === 'error' && (
        <div className="courses-state" role="alert">
          <span className="courses-error-symbol">!</span>
          <h1>Course unavailable</h1>
          <p>We could not load this course for editing.</p>
        </div>
      )}

      {status === 'success' && (
        <div className="course-details">
          <p className="section-kicker">Edit course</p>
          <h1>{course.name}</h1>
          <CourseForm
            cancelTo={`/courses/${id}`}
            initialValues={{
              name: course.name ?? '',
              code: course.code ?? '',
              instructor: course.instructor ?? '',
              description: course.description ?? '',
            }}
            onSubmit={handleUpdate}
            submitLabel="Save changes"
          />
        </div>
      )}
    </section>
  )
}

export default CourseEdit
