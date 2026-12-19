import { PRIORITY_LABELS, STATUS_LABELS, formatDate, isOverdue } from '../utils/format';

export default function TaskCard({ task, busy, onToggle, onStatusChange, onEdit, onDelete }) {
  const done = task.status === 'completed';
  const overdue = isOverdue(task);

  return (
    <li className={`task priority-${task.priority} ${done ? 'is-done' : ''}`}>
      <input
        type="checkbox"
        className="check"
        checked={done}
        disabled={busy}
        onChange={() => onToggle(task)}
        aria-label={done ? `Mark "${task.title}" as not completed` : `Mark "${task.title}" as completed`}
      />
      <div className="task-body">
        <h3>{task.title}</h3>
        {task.description && <p>{task.description}</p>}
        <div className="meta">
          <span className={`badge prio-${task.priority}`}>{PRIORITY_LABELS[task.priority]} priority</span>
          {task.dueDate && (
            <span className={overdue ? 'due overdue' : 'due'}>
              {overdue ? 'Overdue: ' : 'Due '}
              {formatDate(task.dueDate)}
            </span>
          )}
          {done && task.completedAt && <span className="due">Completed {formatDate(task.completedAt)}</span>}
        </div>
      </div>
      <div className="task-actions">
        <label className="visually-hidden" htmlFor={`status-${task._id}`}>Status</label>
        <select id={`status-${task._id}`} className={`status-select st-${task.status}`} value={task.status} disabled={busy} onChange={(e) => onStatusChange(task, e.target.value)}>
          {Object.entries(STATUS_LABELS).map(([value, label]) => (
            <option key={value} value={value}>{label}</option>
          ))}
        </select>
        <button type="button" className="btn btn-quiet" onClick={() => onEdit(task)}>Edit</button>
        <button type="button" className="btn btn-danger-quiet" onClick={() => onDelete(task)}>Delete</button>
      </div>
    </li>
  );
}
