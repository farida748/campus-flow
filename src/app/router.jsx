import { createBrowserRouter } from 'react-router-dom'
import MainLayout from '../layouts/MainLayout'
import Dashboard from '../pages/Dashboard'
import Home from '../pages/Home'
import NotFound from '../pages/NotFound'
import Placeholder from '../pages/Placeholder'
import CoursesList from '../pages/courses/CoursesList'
import CourseDetails from '../pages/courses/CourseDetails'
import CourseCreate from '../pages/courses/CourseCreate'
import CourseEdit from '../pages/courses/CourseEdit'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'dashboard', element: <Dashboard /> },
      { path: 'courses', element: <CoursesList /> },
      { path: 'courses/new', element: <CourseCreate /> },
      { path: 'courses/:id', element: <CourseDetails /> },
      { path: 'courses/:id/edit', element: <CourseEdit /> },
      { path: 'tasks', element: <Placeholder title="Tasks" /> },
      { path: 'tasks/:id', element: <Placeholder title="Task details" /> },
      { path: 'search', element: <Placeholder title="Search" /> },
      { path: 'profile', element: <Placeholder title="Profile" /> },
      { path: '*', element: <NotFound /> },
    ],
  },
])