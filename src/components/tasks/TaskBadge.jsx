import { slugify } from './taskConfig'

// Small colored label for a priority or status value.
// The colour comes from the value's text, so unknown values still render.
function TaskBadge({ kind, value }) {
  return (
    <span className={`task-badge task-badge-${kind}-${slugify(value) || 'none'}`}>
      {value}
    </span>
  )
}

export default TaskBadge
