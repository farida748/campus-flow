import { useRef, useState } from 'react'
import { applyTheme, getSavedTheme } from '../theme'
import '../styles/courses.css'
import '../styles/tasks.css'

const emptyProfile = { name: '', email: '', university: '' }

// Read the saved profile from the browser
function getSavedProfile() {
  try {
    return JSON.parse(localStorage.getItem('profile')) || emptyProfile
  } catch {
    return emptyProfile
  }
}

function Profile() {
  const [profile, setProfile] = useState(getSavedProfile)
  const [theme, setTheme] = useState(getSavedTheme)
  const [message, setMessage] = useState('')
  const nameRef = useRef(null)

  function handleChange(event) {
    const { name, value } = event.target
    setProfile({ ...profile, [name]: value })
    setMessage('')
  }

  function handleSubmit(event) {
    event.preventDefault()
    if (!profile.name.trim()) {
      setMessage('Please enter your name.')
      nameRef.current.focus()
      return
    }
    localStorage.setItem('profile', JSON.stringify(profile))
    setMessage('Profile saved.')
  }

  function handleThemeChange(event) {
    setTheme(event.target.value)
    applyTheme(event.target.value)
  }

  return (
    <section className="courses-page task-page">
      <header className="courses-header">
        <div>
          <p className="section-kicker">Profile</p>
          <h1>Your profile</h1>
          <p>Edit your information and preferences.</p>
        </div>
      </header>

      <form className="course-form task-form" noValidate onSubmit={handleSubmit}>
        {message && (
          <p className="form-success" role="status">
            {message}
          </p>
        )}

        <label className="form-field">
          <span>Name</span>
          <input
            autoFocus
            name="name"
            onChange={handleChange}
            ref={nameRef}
            value={profile.name}
          />
        </label>

        <label className="form-field">
          <span>Email</span>
          <input
            name="email"
            onChange={handleChange}
            type="email"
            value={profile.email}
          />
        </label>

        <label className="form-field">
          <span>University</span>
          <input
            name="university"
            onChange={handleChange}
            value={profile.university}
          />
        </label>

        <label className="form-field">
          <span>Theme</span>
          <select onChange={handleThemeChange} value={theme}>
            <option value="light">Light</option>
            <option value="dark">Dark</option>
          </select>
        </label>

        <div className="form-actions">
          <button className="primary-button" type="submit">
            Save
          </button>
        </div>
      </form>
    </section>
  )
}

export default Profile