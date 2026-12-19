export const STATUS_LABELS = { todo: 'To do', 'in-progress': 'In progress', completed: 'Completed' };
export const PRIORITY_LABELS = { low: 'Low', medium: 'Medium', high: 'High' };

// Dates are stored as UTC midnight, so format/compare them in UTC (no off-by-one day).
export const todayISO = () => new Date().toISOString().slice(0, 10);

export const toDateInput = (value) => (value ? String(value).slice(0, 10) : '');

export const formatDate = (value) =>
  value
    ? new Date(value).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' })
    : '';

export const isOverdue = (task) =>
  Boolean(task.dueDate) && task.status !== 'completed' && toDateInput(task.dueDate) < todayISO();
