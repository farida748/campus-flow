import { useEffect, useState } from 'react'
import apiClient from '../api/client'

function Dashboard() {
  const [status, setStatus] = useState('loading')
  const [courseCount, setCourseCount] = useState(0)

  useEffect(() => {
    const controller = new AbortController()

    async function fetchCourses() {
      try {
        const response = await apiClient.get('/courses', {
          signal: controller.signal,
        })

        if (!Array.isArray(response.data.data)) {
          throw new Error('Unexpected courses response')
        }

        setCourseCount(response.data.data.length)
        setStatus('success')
      } catch {
        if (!controller.signal.aborted) {
          setStatus('error')
        }
      }
    }

    fetchCourses()

    return () => controller.abort()
  }, [])

  return (
    <section>
      <h1>Dashboard</h1>

      {status === 'loading' && <p>Loading courses...</p>}
      {status === 'success' && <p>Courses returned: {courseCount}</p>}
      {status === 'error' && (
        <p role="alert">Unable to load courses. Please try again.</p>
      )}
    </section>
  )
}

export default Dashboard
