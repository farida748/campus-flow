import apiClient from './client'

// All course API calls live here, so pages don't need to know the URLs.
// MockAPI wraps lists in { data: [...] }, so we return response.data.data.
export async function getCourses(signal) {
  const response = await apiClient.get('/courses', { signal })
  return response.data.data ?? []
}

// GET one course by its id. MockAPI may wrap the item in { data: {...} },
// so we support both shapes.
export async function getCourse(id, signal) {
  const response = await apiClient.get(`/courses/${id}`, { signal })
  return response.data.data ?? response.data
}

// POST a new course. `course` = { name, code, instructor, description }
export async function createCourse(course) {
  const response = await apiClient.post('/courses', course)
  return response.data.data ?? response.data
}

// PUT (replace) an existing course
export async function updateCourse(id, course) {
  const response = await apiClient.put(`/courses/${id}`, course)
  return response.data.data ?? response.data
}

// DELETE a course
export async function deleteCourse(id) {
  await apiClient.delete(`/courses/${id}`)
}
