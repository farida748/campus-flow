import apiClient from './client'
import { extractList } from './responseUtils'


function getCourseIdOf(task) {
  if (task.courseId && typeof task.courseId === 'object') {
    return task.courseId.id
  }
  return task.courseId
}


export async function getTasksByCourse(courseId, signal) {
  const response = await apiClient.get('/tasks', { signal })
  const tasks = extractList(response.data)
  if (courseId == null) return []
  // A task with no course id (null, or an object without id) never matches.
  return tasks.filter((task) => {
    const taskCourseId = getCourseIdOf(task)
    return taskCourseId != null && String(taskCourseId) === String(courseId)
  })
}


// ---------------------------------------------------------------------------
// Tasks API for the Tasks module. getTasksByCourse above is unchanged.
// ---------------------------------------------------------------------------

function extractItem(body) {
  return body && !Array.isArray(body) && 'data' in body ? body.data : body
}

export async function getTasks(signal) {
  const response = await apiClient.get('/tasks', { signal })
  return extractList(response.data)
}

export async function getTask(id, signal) {
  const response = await apiClient.get(`/tasks/${id}`, { signal })
  return extractItem(response.data)
}

export async function createTask(task) {
  const response = await apiClient.post('/tasks', task)
  return extractItem(response.data)
}

export async function updateTask(id, task) {
  const response = await apiClient.put(`/tasks/${id}`, task)
  return extractItem(response.data)
}

export async function deleteTask(id) {
  await apiClient.delete(`/tasks/${id}`)
}
