import { Link } from 'react-router-dom'

function NotFound() {
  return (
    <section className="placeholder-page">
      <p className="section-kicker">404</p>
      <h1>Page not found</h1>
      <p>The page you requested does not exist.</p>
      <Link className="primary-button" to="/">
        Back to Home
      </Link>
    </section>
  )
}

export default NotFound
