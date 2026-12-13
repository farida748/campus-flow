import { Link } from 'react-router-dom'
import Icon from '../Icon'
import TaskBadge from './TaskBadge'
import {
  formatDueDate,
  getCourseName,
  getPriorityText,
  getStatusText,
} from './taskConfig'

function TaskCard({ task, courseNames }) {
  const status = getStatusText(task) || 'Not set'
  const priority = getPriorityText(task) || 'Not set'

  return (
    <Link className="task-card" to={`/tasks/${task.id}`}>
      <div className="task-card-top">
        <TaskBadge kind="priority" value={priority} />
        <TaskBadge kind="status" value={status} />
      </div>
      <h2>{task.title || 'Untitled task'}</h2>
      <p className="task-card-course">{getCourseName(task, courseNames)}</p>
      {task.description && (
        <p className="task-card-description">{task.description}</p>
      )}
      <div className="task-card-meta">
        <span>
          <Icon name="calendar" size={16} />
          {formatDueDate(task.dueDate)}
        </span>
        <span className="task-card-open">
          View details <Icon name="arrow" size={16} />
        </span>
      </div>
    </Link>
  )
}

export default TaskCard
