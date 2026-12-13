import { Link, useNavigate } from 'react-router-dom'
import { createCourse } from '../../api/courses'
import CourseForm from '../../components/courses/CourseForm'
import '../../styles/courses.css'

function CourseCreate() {
  const navigate = useNavigate()

  async function handleCreate(course) {
    const created = await createCourse(course)
    // Go to the new course page and pass a success message in router state
    navigate(`/courses/${created.id}`, {
      state: { message: 'Course created successfully.' },
    })
  }

  return (
    <section className="courses-page">
      <Link className="course-back-link" to="/courses">
        ← Back to courses
      </Link>
      <div className="course-details">
        <p className="section-kicker">New course</p>
        <h1>Add a course</h1>
        <CourseForm cancelTo="/courses" onSubmit={handleCreate} submitLabel="Create course" />
      </div>
    </section>
  )
}

export default CourseCreate
