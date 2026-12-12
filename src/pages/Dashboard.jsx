import { useEffect, useState } from 'react'
import apiClient from '../api/client'
import RecentActivity from '../components/dashboard/RecentActivity'
import StatCard from '../components/dashboard/StatCard'
import TaskStatusOverview from '../components/dashboard/TaskStatusOverview'
import UpcomingDeadlines from '../components/dashboard/UpcomingDeadlines'
import Icon from '../components/Icon'
import '../styles/dashboard.css'

const STATUS_VALUES = ['To Do', 'In Progress', 'Completed']

function statusClass(status) {
  return status.replaceAll(' ', '-')
}

function getTaskStatus(task) {
  if (typeof task.status === 'string') {
    return task.status
  }

  if (Array.isArray(task.status) && task.status.length === 1) {
    return task.status[0]
  }

  return null
}

function getApiItems(response) {
  return Array.isArray(response.data?.data)
    ? response.data.data
    : Array.isArray(response.data)
      ? response.data
      : null
}

function Dashboard() {
  const [courses, setCourses] = useState([])
  const [tasks, setTasks] = useState([])
  const [loadState, setLoadState] = useState('loading')
  const [partialError, setPartialError] = useState(false)

  useEffect(() => {
    const controller = new AbortController()

    async function fetchDashboard() {
      try {
        const [courseResult, taskResult] = await Promise.allSettled([
          apiClient.get('/courses', { signal: controller.signal }),
          apiClient.get('/tasks', { signal: controller.signal }),
        ])

        const courseItems =
          courseResult.status === 'fulfilled'
            ? getApiItems(courseResult.value)
            : null
        const taskItems =
          taskResult.status === 'fulfilled'
            ? getApiItems(taskResult.value)
            : null

        if (!courseItems && !taskItems) {
          throw new Error('Dashboard endpoints failed')
        }

        setCourses(courseItems || [])
        setTasks(taskItems || [])
        setPartialError(!courseItems || !taskItems)
        setLoadState('success')
      } catch {
        if (!controller.signal.aborted) {
          setLoadState('error')
        }
      }
    }

    fetchDashboard()

    return () => controller.abort()
  }, [])

  const statusCounts = STATUS_VALUES.reduce((counts, status) => {
    counts[status] = tasks.filter(
      (task) => getTaskStatus(task) === status,
    ).length
    return counts
  }, {})

  if (loadState === 'loading') {
    return (
      <section className="dashboard-page" aria-live="polite">
        <div className="dashboard-loading">
          <span className="loading-spinner" />
          <p>Loading your student workspace...</p>
        </div>
      </section>
    )
  }

  if (loadState === 'error') {
    return (
      <section className="dashboard-page">
        <div className="dashboard-error" role="alert">
          <span className="error-symbol">!</span>
          <h1>Dashboard unavailable</h1>
          <p>We could not load courses and tasks. Please try again.</p>
        </div>
      </section>
    )
  }

  return (
    <section className="dashboard-page">
      <header className="dashboard-header">
        <div>
          <p className="section-kicker">Student dashboard</p>
          <h1>Good to see you.</h1>
          <p>
            Here is a clear view of your courses, tasks, and upcoming work.
          </p>
        </div>
        <div className="dashboard-date">
          <Icon name="calendar" size={18} />
          <span>
            {new Intl.DateTimeFormat('en', {
              weekday: 'short',
              day: 'numeric',
              month: 'long',
            }).format(new Date())}
          </span>
        </div>
      </header>

      {partialError && (
        <div className="dashboard-alert" role="alert">
          Some dashboard data could not be loaded. Available information is
          shown below.
        </div>
      )}

      <div className="dashboard-summary">
        <StatCard
          icon="courses"
          label="Total Courses"
          note="Courses in your workspace"
          tone="green"
          value={courses.length}
        />
        <StatCard
          icon="tasks"
          label="Total Tasks"
          note="Assignments and study tasks"
          tone="amber"
          value={tasks.length}
        />
        <div className="status-summary">
          <p>Task status</p>
          <div>
            {STATUS_VALUES.map((status) => (
              <span key={status}>
                <i
                  className={`status-dot status-dot-${statusClass(status)}`}
                />
                <strong>{statusCounts[status]}</strong>
                {status}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="dashboard-grid">
        <TaskStatusOverview tasks={tasks} />
        <UpcomingDeadlines tasks={tasks} />
        <RecentActivity tasks={tasks} />
      </div>
    </section>
  )
}

export default Dashboard
