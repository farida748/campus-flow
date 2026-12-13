import { Link, useNavigate } from 'react-router-dom'
import { createTask } from '../../api/tasks'
import TaskForm from '../../components/tasks/TaskForm'
import useCourseOptions from '../../components/tasks/useCourseOptions'
import { buildTaskPayload } from '../../components/tasks/taskConfig'
import '../../styles/courses.css'
import '../../styles/tasks.css'

function TaskCreate() {
  const navigate = useNavigate()
  const { courses, status: coursesStatus } = useCourseOptions()

  async function handleCreate(values) {
    const created = await createTask(buildTaskPayload(values))
    navigate(created?.id ? `/tasks/${created.id}` : '/tasks', {
      state: { message: 'Task created successfully.' },
    })
  }

  return (
    <section className="courses-page task-page">
      <Link className="course-back-link" to="/tasks">
        ← Back to tasks
      </Link>
      <div className="course-details">
        <p className="section-kicker">New task</p>
        <h1>Add a task</h1>
        {coursesStatus === 'error' && (
          <p className="form-alert" role="alert">
            Courses could not be loaded. You can still fill in the other fields.
          </p>
        )}
        <TaskForm
          cancelTo="/tasks"
          courses={courses}
          onSubmit={handleCreate}
          submitLabel="Create task"
        />
      </div>
    </section>
  )
}

export default TaskCreate
