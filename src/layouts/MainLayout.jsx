import { Outlet } from 'react-router-dom'
import Footer from '../components/layout/Footer'
import Navbar from '../components/layout/Navbar'
import '../styles/layout.css'

function MainLayout() {
  return (
    <div className="application">
      <Navbar />
      <main className="application-main">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}

export default MainLayout
