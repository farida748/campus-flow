// Task field rules and pure helpers.
// Every task value, label, and the request-body shape lives in this file,
// so a backend change is a one-file edit.

// Status values match the Dashboard convention (STATUS_VALUES).
// NOT confirmed by the backend: the API doc does not list enum values.
export const TASK_STATUS_OPTIONS = ['To Do', 'In Progress', 'Completed']

// Priority values come from the project brief (Low / Medium / High).
// NOT confirmed by the backend.
export const TASK_PRIORITY_OPTIONS = ['Low', 'Medium', 'High']

export const DEFAULT_FILTERS = {
  search: '',
  status: '',
  priority: '',
  courseId: '',
  sortBy: 'dueDate',
  sortOrder: 'asc',
}

const PRIORITY_RANK = Object.fromEntries(
  TASK_PRIORITY_OPTIONS.map((value, index) => [value, index]),
)
const DATE_ONLY = /^\d{4}-\d{2}-\d{2}$/

// status / priority may arrive as a string or as an array. Returns text.
export function toText(value) {
  if (Array.isArray(value)) return value.join(' / ')
  return typeof value === 'string' ? value : ''
}

export function getStatusText(task) {
  return toText(task.status)
}

export function getPriorityText(task) {
  return toText(task.priority)
}

// courseId may arrive as a plain id or as a populated object { id, name }.
export function getCourseId(task) {
  const value = task.courseId
  if (value && typeof value === 'object') {
    return value.id == null ? '' : String(value.id)
  }
  return value == null ? '' : String(value)
}

export function getCourseName(task, courseNames = {}) {
  const value = task.courseId
  if (value && typeof value === 'object' && value.name) return value.name
  const id = getCourseId(task)
  if (!id) return 'Unlisted course'
  return courseNames[id] || `Course ${id}`
}

export function slugify(value) {
  return String(value)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

export function formatDueDate(value) {
  if (!value) return 'No due date'
  const date = DATE_ONLY.test(value)
    ? new Date(`${value}T00:00:00`)
    : new Date(value)
  if (Number.isNaN(date.getTime())) return String(value)
  return date.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

export function uniqueSorted(values) {
  return [...new Set(values.filter(Boolean))].sort((a, b) => a.localeCompare(b))
}

// Due dates are compared as YYYY-MM-DD strings. Tasks without a due date
// always go last, whatever the sort order.
function compareDueDates(a, b, sortOrder) {
  const dueA = a.dueDate || ''
  const dueB = b.dueDate || ''
  if (!dueA || !dueB) return (dueA ? 0 : 1) - (dueB ? 0 : 1)
  const diff = dueA.localeCompare(dueB)
  return sortOrder === 'desc' ? -diff : diff
}

function compareTasks(a, b, { sortBy, sortOrder }) {
  if (sortBy === 'priority') {
    const rankA = PRIORITY_RANK[getPriorityText(a)]
    const rankB = PRIORITY_RANK[getPriorityText(b)]
    // Unknown priority values always go last, whatever the sort order.
    if (rankA === undefined || rankB === undefined) {
      if (rankA !== rankB) return rankA === undefined ? 1 : -1
    } else if (rankA !== rankB) {
      const diff = rankA - rankB
      return sortOrder === 'desc' ? -diff : diff
    }
  }
  return compareDueDates(a, b, sortOrder)
}

// Applies search, status, priority, and course filters together (AND),
// then sorts. Returns a new array; the input array is not changed.
export function filterAndSortTasks(tasks, filters) {
  const search = filters.search.trim().toLowerCase()
  return tasks
    .filter((task) => {
      if (search && !String(task.title ?? '').toLowerCase().includes(search)) {
        return false
      }
      if (filters.status && getStatusText(task) !== filters.status) return false
      if (filters.priority && getPriorityText(task) !== filters.priority) {
        return false
      }
      if (filters.courseId && getCourseId(task) !== filters.courseId) return false
      return true
    })
    .sort((a, b) => compareTasks(a, b, filters))
}

// Converts a loaded task into the values TaskForm uses.
export function taskToFormValues(task) {
  return {
    title: task.title ?? '',
    description: task.description ?? '',
    courseId: getCourseId(task),
    dueDate: task.dueDate ?? '',
    priority: getPriorityText(task),
    status: getStatusText(task),
  }
}

function omit(object, keys) {
  return Object.fromEntries(
    Object.entries(object).filter(([key]) => !keys.includes(key)),
  )
}

const SERVER_MANAGED_FIELDS = ['id', 'createdAt', 'updatedAt']

// The ONLY place where the request body is built.
// Points not yet confirmed by the backend:
//  - courseId is sent as the plain id string the user picked.
//  - status and priority are sent as the plain strings the user picked.
// On edit, fields the form does not show (for example userId) are copied
// from the task as it was loaded, so a PUT does not drop them. Server-managed
// fields (id, createdAt, updatedAt) are never sent.
export function buildTaskPayload(values, loadedTask = null) {
  const base = loadedTask ? omit(loadedTask, SERVER_MANAGED_FIELDS) : {}
  return {
    ...base,
    title: values.title.trim(),
    description: values.description.trim(),
    courseId: values.courseId,
    dueDate: values.dueDate,
    priority: values.priority,
    status: values.status,
  }
}
