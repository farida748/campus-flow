import Icon from '../Icon'

function CourseSearch({ value, onChange }) {
  return (
    <label className="courses-search">
      <Icon name="search" size={18} />
      <input
        aria-label="Search courses by name"
        onChange={(event) => onChange(event.target.value)}
        placeholder="Search by course name"
        type="search"
        value={value}
      />
    </label>
  )
}

export default CourseSearch
