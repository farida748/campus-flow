import Icon from '../Icon'

const SORT_BY_OPTIONS = [
  { value: 'dueDate', label: 'Due date' },
  { value: 'priority', label: 'Priority' },
]

const SORT_ORDER_OPTIONS = [
  { value: 'asc', label: 'Ascending' },
  { value: 'desc', label: 'Descending' },
]

// A labelled native <select>. options is [{ value, label }].
function FilterSelect({ label, value, onChange, options, allLabel }) {
  return (
    <label className="task-select">
      <span>{label}</span>
      <select onChange={(event) => onChange(event.target.value)} value={value}>
        {allLabel && <option value="">{allLabel}</option>}
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  )
}

// statusOptions / priorityOptions are plain strings taken from the loaded
// tasks; courseOptions is [{ value, label }] built from the loaded tasks.
function TaskFilters({
  filters,
  onChange,
  onReset,
  resetDisabled,
  statusOptions,
  priorityOptions,
  courseOptions,
}) {
  function update(name, value) {
    onChange({ ...filters, [name]: value })
  }

  return (
    <div className="task-toolbar" role="search">
      <label className="task-search">
        <Icon name="search" size={18} />
        <input
          aria-label="Search tasks by title"
          onChange={(event) => update('search', event.target.value)}
          placeholder="Search by task title"
          type="search"
          value={filters.search}
        />
      </label>

      <div className="task-filter-row">
        <FilterSelect
          allLabel="All statuses"
          label="Status"
          onChange={(value) => update('status', value)}
          options={statusOptions.map((value) => ({ value, label: value }))}
          value={filters.status}
        />
        <FilterSelect
          allLabel="All priorities"
          label="Priority"
          onChange={(value) => update('priority', value)}
          options={priorityOptions.map((value) => ({ value, label: value }))}
          value={filters.priority}
        />
        <FilterSelect
          allLabel="All courses"
          label="Course"
          onChange={(value) => update('courseId', value)}
          options={courseOptions}
          value={filters.courseId}
        />
        <FilterSelect
          label="Sort by"
          onChange={(value) => update('sortBy', value)}
          options={SORT_BY_OPTIONS}
          value={filters.sortBy}
        />
        <FilterSelect
          label="Order"
          onChange={(value) => update('sortOrder', value)}
          options={SORT_ORDER_OPTIONS}
          value={filters.sortOrder}
        />
      </div>

      <div className="task-toolbar-footer">
        <button
          className="secondary-button"
          disabled={resetDisabled}
          onClick={onReset}
          type="button"
        >
          Reset filters
        </button>
      </div>
    </div>
  )
}

export default TaskFilters
