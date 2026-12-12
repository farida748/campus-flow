import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import Icon from '../Icon'

const links = [
  { label: 'Home', to: '/', icon: 'home' },
  { label: 'Courses', to: '/courses', icon: 'courses' },
  { label: 'Tasks', to: '/tasks', icon: 'tasks' },
  { label: 'Search', to: '/search', icon: 'search' },
  { label: 'Profile', to: '/profile', icon: 'profile' },
]

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="site-navbar">
      <div className="navbar-inner">
        <NavLink aria-label="CampusFlow home" className="brand" to="/">
          <span className="brand-symbol">
            <span />
            <span />
          </span>
          <span>CampusFlow</span>
        </NavLink>

        <button
          aria-controls="primary-navigation"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="mobile-menu-button"
          onClick={() => setMenuOpen((open) => !open)}
          type="button"
        >
          <Icon name={menuOpen ? 'close' : 'menu'} />
        </button>

        <nav
          aria-label="Primary navigation"
          className={`primary-navigation${menuOpen ? ' is-open' : ''}`}
          id="primary-navigation"
        >
          {links.map((link) => (
            <NavLink
              className={({ isActive }) =>
                `nav-link${isActive ? ' is-active' : ''}`
              }
              end={link.to === '/'}
              key={link.to}
              onClick={() => setMenuOpen(false)}
              to={link.to}
            >
              <Icon name={link.icon} size={17} />
              <span>{link.label}</span>
            </NavLink>
          ))}
        </nav>

        <NavLink className="navbar-cta" to="/dashboard">
          Open Dashboard
          <Icon name="arrow" size={17} />
        </NavLink>
      </div>
    </header>
  )
}

export default Navbar
