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
