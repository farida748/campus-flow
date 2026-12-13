import apiClient from './client'


function getCourseIdOf(task) {
  if (task.courseId && typeof task.courseId === 'object') {
    return task.courseId.id
  }
  return task.courseId
}


export async function getTasksByCourse(courseId, signal) {
  const response = await apiClient.get('/tasks', { signal })
  const tasks = response.data.data ?? []
  return tasks.filter((task) => String(getCourseIdOf(task)) === String(courseId))
}
