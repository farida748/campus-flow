import { useEffect, useMemo, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { getCourses } from '../../api/courses'
import { getTasks } from '../../api/tasks'
import TaskCard from '../../components/tasks/TaskCard'
import TaskFilters from '../../components/tasks/TaskFilters'
import {
  DEFAULT_FILTERS,
  filterAndSortTasks,
  getCourseId,
  getCourseName,
  getPriorityText,
  getStatusText,
  uniqueSorted,
} from '../../components/tasks/taskConfig'
import '../../styles/courses.css'
import '../../styles/tasks.css'

function TasksList() {
  const [tasks, setTasks] = useState([])
  const [courseNames, setCourseNames] = useState({})
  const [status, setStatus] = useState('loading')
  const [coursesFailed, setCoursesFailed] = useState(false)
  const [reloadKey, setReloadKey] = useState(0)
  const [filters, setFilters] = useState(DEFAULT_FILTERS)

  const location = useLocation()
  const successMessage = location.state?.message

  useEffect(() => {
    const controller = new AbortController()

    async function loadTasks() {
      setStatus('loading')
      const [taskResult, courseResult] = await Promise.allSettled([
        getTasks(controller.signal),
        getCourses(controller.signal),
      ])
      if (controller.signal.aborted) return

      // Tasks are required for this page. Course names are optional.
      if (taskResult.status === 'rejected') {
        setStatus('error')
        return
      }

      const names = {}
      if (courseResult.status === 'fulfilled') {
        courseResult.value.forEach((course) => {
          names[String(course.id)] = course.name
        })
      }
      setTasks(taskResult.value)
      setCourseNames(names)
      setCoursesFailed(courseResult.status === 'rejected')
      setStatus('success')
    }

    loadTasks()

    return () => controller.abort()
  }, [reloadKey])

  // Filter options are built from the tasks the API actually returned.
  const statusOptions = useMemo(
    () => uniqueSorted(tasks.map(getStatusText)),
    [tasks],
  )
  const priorityOptions = useMemo(
    () => uniqueSorted(tasks.map(getPriorityText)),
    [tasks],
  )
  const courseOptions = useMemo(() => {
    const byId = new Map()
    tasks.forEach((task) => {
      const id = getCourseId(task)
      if (id && !byId.has(id)) byId.set(id, getCourseName(task, courseNames))
    })
    return [...byId]
      .map(([value, label]) => ({ value, label }))
      .sort((a, b) => a.label.localeCompare(b.label))
  }, [tasks, courseNames])

  const visibleTasks = useMemo(
    () => filterAndSortTasks(tasks, filters),
    [tasks, filters],
  )

  const filtersActive = Object.keys(DEFAULT_FILTERS).some(
    (key) => filters[key] !== DEFAULT_FILTERS[key],
  )

  if (status === 'loading') {
    return (
      <section className="courses-page task-page" aria-live="polite">
        <div className="courses-state">
          <span className="courses-spinner" />
          <p>Loading tasks...</p>
        </div>
      </section>
    )
  }

  if (status === 'error') {
    return (
      <section className="courses-page task-page">
        <div className="courses-state" role="alert">
          <span className="courses-error-symbol">!</span>
          <h1>Tasks unavailable</h1>
          <p>We could not load your tasks. Please try again.</p>
          <button
            className="primary-button"
            onClick={() => setReloadKey((key) => key + 1)}
            type="button"
          >
            Try again
          </button>
        </div>
      </section>
    )
  }

  return (
    <section className="courses-page task-page">
      <header className="courses-header">
        <div>
          <p className="section-kicker">Tasks</p>
          <h1>Your tasks</h1>
          <p>
            {tasks.length} {tasks.length === 1 ? 'task' : 'tasks'} in your
            workspace
          </p>
        </div>
        <div className="courses-header-actions">
          <Link className="primary-button" to="/tasks/new">
            + Add task
          </Link>
        </div>
      </header>

      {successMessage && (
        <p className="form-success" role="status">
          {successMessage}
        </p>
      )}

      {coursesFailed && (
        <p className="form-alert" role="alert">
          Course names could not be loaded, so some tasks may show a course
          number instead of a name.
        </p>
      )}

      <TaskFilters
        courseOptions={courseOptions}
        filters={filters}
        onChange={setFilters}
        onReset={() => setFilters(DEFAULT_FILTERS)}
        priorityOptions={priorityOptions}
        resetDisabled={!filtersActive}
        statusOptions={statusOptions}
      />

      {tasks.length === 0 ? (
        <p className="courses-empty">No tasks yet. Add your first task.</p>
      ) : visibleTasks.length === 0 ? (
        <p className="courses-empty">
          No tasks match your filters.{' '}
          <button
            className="text-button task-inline-button"
            onClick={() => setFilters(DEFAULT_FILTERS)}
            type="button"
          >
            Clear filters
          </button>
        </p>
      ) : (
        <>
          <p className="task-count" aria-live="polite">
            Showing {visibleTasks.length} of {tasks.length}
          </p>
          <ul className="task-grid">
            {visibleTasks.map((task) => (
              <li key={task.id}>
                <TaskCard courseNames={courseNames} task={task} />
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  )
}

export default TasksList
