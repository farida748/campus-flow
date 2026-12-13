import { extractList } from './responseUtils'
import apiClient from './client'
export async function getCourses(signal) {
  const response = await apiClient.get('/courses', { signal })
  return extractList(response.data)
}


export async function getCourse(id, signal) {
  const response = await apiClient.get(`/courses/${id}`, { signal })
  return response.data.data ?? response.data
}


export async function createCourse(course) {
  const response = await apiClient.post('/courses', course)
  return response.data.data ?? response.data
}


export async function updateCourse(id, course) {
  const response = await apiClient.put(`/courses/${id}`, course)
  return response.data.data ?? response.data
}


export async function deleteCourse(id) {
  await apiClient.delete(`/courses/${id}`)
}
