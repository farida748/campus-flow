import { Outlet } from 'react-router-dom'

function MainLayout() {
  return (
    <div>
      <header>Navbar</header>
      <aside>Sidebar</aside>
      <main>
        <Outlet />
      </main>
    </div>
  )
}

export default MainLayout
