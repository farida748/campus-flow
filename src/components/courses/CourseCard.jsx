import { Link } from 'react-router-dom'
import Icon from '../Icon'

function CourseCard({ course }) {
  return (
    <Link className="course-card" to={`/courses/${course.id}`}>
      <span className="course-code">{course.code}</span>
      <h2>{course.name}</h2>
      <p className="course-instructor">{course.instructor}</p>
      <p className="course-description">{course.description}</p>
      <span className="course-link">
        View details <Icon name="arrow" size={16} />
      </span>
    </Link>
  )
}

export default CourseCard
