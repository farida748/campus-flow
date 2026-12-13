import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'

const emptyCourse = { name: '', code: '', instructor: '', description: '' }

function validate(values) {
  const errors = {}
  if (values.name.trim().length < 3) errors.name = 'Name must be at least 3 characters.'
  if (!values.code.trim()) errors.code = 'Code is required.'
  if (!values.instructor.trim()) errors.instructor = 'Instructor is required.'
  return errors
}

// One form used for both "Add course" and "Edit course".
function CourseForm({ initialValues = emptyCourse, submitLabel, cancelTo, onSubmit }) {
  const [values, setValues] = useState({ ...emptyCourse, ...initialValues })
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')

  // useRef gives us the real <input> DOM element so we can focus it
  const nameInputRef = useRef(null)

  useEffect(() => {
    nameInputRef.current?.focus()
  }, [])

  function handleChange(event) {
    const { name, value } = event.target
    setValues((current) => ({ ...current, [name]: value }))
    // Clear the error of this field while the user is fixing it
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
      await onSubmit({
        name: values.name.trim(),
        code: values.code.trim().toUpperCase(),
        instructor: values.instructor.trim(),
        description: values.description.trim(),
      })
    } catch (error) {
      // Show the API's own message when it sends one (e.g. MockAPI record limit)
      const apiMessage = error.response?.data?.error
      setSubmitError(apiMessage || 'Something went wrong while saving. Please try again.')
      setSubmitting(false)
    }
  }

  return (
    <form className="course-form" noValidate onSubmit={handleSubmit}>
      {submitError && (
        <p className="form-alert" role="alert">
          {submitError}
        </p>
      )}

      <label className="form-field">
        <span>Course name</span>
        <input
          aria-invalid={Boolean(errors.name)}
          name="name"
          onChange={handleChange}
          placeholder="e.g. Human Computer Interaction"
          ref={nameInputRef}
          value={values.name}
        />
        {errors.name && <small>{errors.name}</small>}
      </label>

      <div className="form-row">
        <label className="form-field">
          <span>Code</span>
          <input
            aria-invalid={Boolean(errors.code)}
            name="code"
            onChange={handleChange}
            placeholder="e.g. CS305"
            value={values.code}
          />
          {errors.code && <small>{errors.code}</small>}
        </label>

        <label className="form-field">
          <span>Instructor</span>
          <input
            aria-invalid={Boolean(errors.instructor)}
            name="instructor"
            onChange={handleChange}
            placeholder="e.g. Dr. Ahmed Ali"
            value={values.instructor}
          />
          {errors.instructor && <small>{errors.instructor}</small>}
        </label>
      </div>

      <label className="form-field">
        <span>Description</span>
        <textarea
          name="description"
          onChange={handleChange}
          placeholder="What is this course about?"
          rows={5}
          value={values.description}
        />
      </label>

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

export default CourseForm
