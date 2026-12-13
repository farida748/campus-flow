import { useEffect, useState } from 'react'
import { getCourses } from '../../api/courses'

// Loads the course list for the course picker in TaskForm.
export default function useCourseOptions() {
  const [state, setState] = useState({ courses: [], status: 'loading' })

  useEffect(() => {
    const controller = new AbortController()

    getCourses(controller.signal)
      .then((courses) => setState({ courses, status: 'success' }))
      .catch(() => {
        if (!controller.signal.aborted) setState({ courses: [], status: 'error' })
      })

    return () => controller.abort()
  }, [])

  return state
}
