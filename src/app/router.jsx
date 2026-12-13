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
import TasksList from '../pages/tasks/TasksList'
import TaskCreate from '../pages/tasks/TaskCreate'
import TaskDetails from '../pages/tasks/TaskDetails'
import TaskEdit from '../pages/tasks/TaskEdit'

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
      { path: 'tasks', element: <TasksList /> },
      { path: 'tasks/new', element: <TaskCreate /> },
      { path: 'tasks/:id', element: <TaskDetails /> },
      { path: 'tasks/:id/edit', element: <TaskEdit /> },
      { path: 'search', element: <Placeholder title="Search" /> },
      { path: 'profile', element: <Placeholder title="Profile" /> },
      { path: '*', element: <NotFound /> },
    ],
  },
])