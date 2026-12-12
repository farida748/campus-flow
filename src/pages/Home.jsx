import { Link } from 'react-router-dom'
import Icon from '../components/Icon'
import '../styles/home.css'

const quickLinks = [
  {
    title: 'Courses',
    description: 'Keep every class, instructor, and resource within reach.',
    to: '/courses',
    icon: 'courses',
  },
  {
    title: 'Tasks',
    description: 'Turn assignments into a clear, actionable plan.',
    to: '/tasks',
    icon: 'tasks',
  },
  {
    title: 'Search',
    description: 'Find the course or task you need without the clutter.',
    to: '/search',
    icon: 'search',
  },
  {
    title: 'Profile',
    description: 'Keep your student workspace and preferences in one place.',
    to: '/profile',
    icon: 'profile',
  },
]

function Home() {
  return (
    <div className="home-page">
      <section className="hero-section">
        <div className="hero-copy">
          <p className="section-kicker">A clearer student workspace</p>
          <h1>Make every study week feel manageable.</h1>
          <p className="hero-description">
            CampusFlow brings courses, assignments, deadlines, and priorities
            into one focused place—so you can spend less time organizing and
            more time learning.
          </p>
          <div className="hero-actions">
            <Link className="primary-button" to="/dashboard">
              Open Dashboard
              <Icon name="arrow" size={18} />
            </Link>
            <Link className="text-button" to="/courses">
              Browse courses
            </Link>
          </div>
          <div className="hero-proof">
            <span>One workspace</span>
            <span>Clear priorities</span>
            <span>Less overwhelm</span>
          </div>
        </div>

        <div className="hero-board" aria-label="CampusFlow workspace preview">
          <div className="board-topline">
            <div>
              <span>THIS WEEK</span>
              <strong>Keep your momentum</strong>
            </div>
            <span className="board-avatar">CF</span>
          </div>

          <div className="board-progress">
            <div>
              <span>Weekly focus</span>
              <strong>On track</strong>
            </div>
            <span className="progress-track">
              <span />
            </span>
          </div>

          <div className="board-columns">
            <div>
              <span className="board-column-label">PLAN</span>
              <article>
                <span className="board-tag">Course work</span>
                <strong>Review weekly topics</strong>
                <small>Plan your next study block</small>
              </article>
            </div>
            <div>
              <span className="board-column-label">FOCUS</span>
              <article>
                <span className="board-tag board-tag-warm">Priority</span>
                <strong>Finish the key task</strong>
                <small>One clear next step</small>
              </article>
            </div>
          </div>
        </div>
      </section>

      <section className="quick-links-section">
        <div className="section-heading">
          <div>
            <p className="section-kicker">Your workspace</p>
            <h2>Everything important, easy to reach.</h2>
          </div>
          <p>
            Move from an overview to the detail you need without breaking your
            study flow.
          </p>
        </div>

        <div className="quick-links-grid">
          {quickLinks.map((item) => (
            <Link className="quick-link-card" key={item.to} to={item.to}>
              <span className="quick-link-icon">
                <Icon name={item.icon} />
              </span>
              <span>
                <strong>{item.title}</strong>
                <small>{item.description}</small>
              </span>
              <Icon name="arrow" size={18} />
            </Link>
          ))}
        </div>
      </section>

      <section className="features-section">
        <div className="feature-intro">
          <p className="section-kicker">Built for real student routines</p>
          <h2>A calm system for busy semesters.</h2>
          <p>
            CampusFlow keeps the essentials visible, while giving you enough
            structure to plan confidently without turning productivity into
            another task.
          </p>
        </div>

        <div className="feature-list">
          <article>
            <span>01</span>
            <div>
              <h3>See the whole week</h3>
              <p>
                Understand upcoming work and recent progress from one focused
                dashboard.
              </p>
            </div>
          </article>
          <article>
            <span>02</span>
            <div>
              <h3>Choose what matters next</h3>
              <p>
                Priorities and deadlines make the next useful action easier to
                identify.
              </p>
            </div>
          </article>
          <article>
            <span>03</span>
            <div>
              <h3>Stay connected to your courses</h3>
              <p>
                Keep tasks connected to the courses and context they belong to.
              </p>
            </div>
          </article>
        </div>
      </section>

      <section className="home-cta">
        <div>
          <p className="section-kicker">Ready when you are</p>
          <h2>Start with a clearer view of your work.</h2>
        </div>
        <Link className="primary-button" to="/dashboard">
          Go to Dashboard
          <Icon name="arrow" size={18} />
        </Link>
      </section>
    </div>
  )
}

export default Home
