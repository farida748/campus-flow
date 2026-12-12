import { createBrowserRouter } from 'react-router-dom'
import MainLayout from '../layouts/MainLayout'
import Dashboard from '../pages/Dashboard'
import Home from '../pages/Home'
import NotFound from '../pages/NotFound'
import Placeholder from '../pages/Placeholder'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: 'dashboard',
        element: <Dashboard />,
      },
      {
        path: 'courses',
        element: <Placeholder title="Courses" />,
      },
      {
        path: 'courses/:id',
        element: <Placeholder title="Course details" />,
      },
      {
        path: 'tasks',
        element: <Placeholder title="Tasks" />,
      },
      {
        path: 'tasks/:id',
        element: <Placeholder title="Task details" />,
      },
      {
        path: 'search',
        element: <Placeholder title="Search" />,
      },
      {
        path: 'profile',
        element: <Placeholder title="Profile" />,
      },
      {
        path: '*',
        element: <NotFound />,
      },
    ],
  },
])
