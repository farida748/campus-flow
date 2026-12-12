import { NavLink } from 'react-router-dom'

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <span className="footer-logo">CF</span>
          <div>
            <strong>CampusFlow</strong>
            <p>Your semester, organized in one calm workspace.</p>
          </div>
        </div>

        <nav aria-label="Footer navigation" className="footer-links">
          <NavLink to="/dashboard">Dashboard</NavLink>
          <NavLink to="/courses">Courses</NavLink>
          <NavLink to="/tasks">Tasks</NavLink>
          <NavLink to="/search">Search</NavLink>
          <NavLink to="/profile">Profile</NavLink>
        </nav>

        <p className="footer-note">
          Built for focused student work.
          <span>© {new Date().getFullYear()} CampusFlow</span>
        </p>
      </div>
    </footer>
  )
}

export default Footer
