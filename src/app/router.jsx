import { createBrowserRouter } from 'react-router-dom'
import MainLayout from '../layouts/MainLayout'
import Dashboard from '../pages/Dashboard'
import NotFound from '../pages/NotFound'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <Dashboard />,
      },
      {
        path: 'courses',
        element: <p>Courses</p>,
      },
      {
        path: 'courses/:id',
        element: <p>Course details</p>,
      },
      {
        path: 'tasks',
        element: <p>Tasks</p>,
      },
      {
        path: 'tasks/:id',
        element: <p>Task details</p>,
      },
      {
        path: 'profile',
        element: <p>Profile</p>,
      },
      {
        path: '*',
        element: <NotFound />,
      },
    ],
  },
])
