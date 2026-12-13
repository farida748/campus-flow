import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { getCourses } from '../../api/courses'
import CourseCard from '../../components/courses/CourseCard'
import CourseSearch from '../../components/courses/CourseSearch'
import '../../styles/courses.css'

function CoursesList() {
  const [courses, setCourses] = useState([])
  const [status, setStatus] = useState('loading') // 'loading' | 'error' | 'success'
  const [search, setSearch] = useState('')
  const [reloadKey, setReloadKey] = useState(0)
  // Success message sent after deleting a course
  const location = useLocation()
  const successMessage = location.state?.message

  useEffect(() => {
    const controller = new AbortController()

    async function fetchCourses() {
      setStatus('loading')
      try {
        const data = await getCourses(controller.signal)
        setCourses(data)
        setStatus('success')
      } catch {
        if (!controller.signal.aborted) {
          setStatus('error')
        }
      }
    }

    fetchCourses()

    // Cancel the request if the user leaves the page before it finishes
    return () => controller.abort()
  }, [reloadKey])

  const searchText = search.trim().toLowerCase()
  const visibleCourses = courses.filter((course) =>
    course.name.toLowerCase().includes(searchText),
  )

  if (status === 'loading') {
    return (
      <section className="courses-page" aria-live="polite">
        <div className="courses-state">
          <span className="courses-spinner" />
          <p>Loading courses...</p>
        </div>
      </section>
    )
  }

  if (status === 'error') {
    return (
      <section className="courses-page">
        <div className="courses-state" role="alert">
          <span className="courses-error-symbol">!</span>
          <h1>Courses unavailable</h1>
          <p>We could not load your courses. Please try again.</p>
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
      <header className="courses-header">
        <div>
          <p className="section-kicker">Courses</p>
          <h1>Your courses</h1>
          <p>
            {courses.length} {courses.length === 1 ? 'course' : 'courses'} in
            your workspace
          </p>
        </div>

        <div className="courses-header-actions">
          <CourseSearch value={search} onChange={setSearch} />
          <Link className="primary-button" to="/courses/new">
            + Add course
          </Link>
        </div>
      </header>

      {successMessage && (
        <p className="form-success" role="status">
          {successMessage}
        </p>
      )}

      {courses.length === 0 ? (
        <p className="courses-empty">No courses yet.</p>
      ) : visibleCourses.length === 0 ? (
        <p className="courses-empty">No courses match "{search}".</p>
      ) : (
        <ul className="courses-grid">
          {visibleCourses.map((course) => (
            <li key={course.id}>
              <CourseCard course={course} />
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

export default CoursesList
