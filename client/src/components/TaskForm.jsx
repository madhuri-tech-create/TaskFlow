import { useEffect, useRef, useState } from 'react';
import { toDateInput } from '../utils/format';

const EMPTY = { title: '', description: '', status: 'todo', priority: 'medium', dueDate: '' };

function validate(values) {
  const errors = {};
  const title = values.title.trim();
  if (!title) errors.title = 'Enter a title for the task.';
  else if (title.length < 3) errors.title = 'Title must be at least 3 characters.';
  else if (title.length > 100) errors.title = 'Title cannot exceed 100 characters.';
  if (values.description.length > 500) errors.description = 'Description cannot exceed 500 characters.';
  return errors;
}

export default function TaskForm({ task, onSubmit, onClose }) {
  const editing = Boolean(task);
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState('');
  const [saving, setSaving] = useState(false);
  const titleRef = useRef(null);

  useEffect(() => {
    setValues(task ? { ...EMPTY, ...task, dueDate: toDateInput(task.dueDate) } : EMPTY);
    titleRef.current?.focus();
  }, [task]);

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const set = (field) => (e) => setValues((v) => ({ ...v, [field]: e.target.value }));

  async function handleSubmit(e) {
    e.preventDefault();
    setFormError('');
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length) return;

    setSaving(true);
    try {
      await onSubmit({
        title: values.title.trim(),
        description: values.description.trim(),
        status: values.status,
        priority: values.priority,
        dueDate: values.dueDate || null,
      });
    } catch (err) {
      // Show server-side validation messages next to the right field.
      const fieldErrors = {};
      (err.details || []).forEach((d) => { if (d.field) fieldErrors[d.field] = d.message; });
      setErrors(fieldErrors);
      setFormError(Object.keys(fieldErrors).length ? 'Fix the highlighted fields and try again.' : err.message);
      setSaving(false);
    }
  }

  return (
    <div className="overlay" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <form className="dialog" role="dialog" aria-modal="true" aria-labelledby="form-title" onSubmit={handleSubmit} noValidate>
        <h2 id="form-title">{editing ? 'Edit task' : 'New task'}</h2>

        <label className="field">
          <span>Title</span>
          <input ref={titleRef} value={values.title} onChange={set('title')} maxLength={120} aria-invalid={Boolean(errors.title)} placeholder="e.g. Submit assessment" />
          {errors.title && <small className="error">{errors.title}</small>}
        </label>

        <label className="field">
          <span>Description <em>(optional)</em></span>
          <textarea rows={3} value={values.description} onChange={set('description')} aria-invalid={Boolean(errors.description)} />
          <small className={values.description.length > 500 ? 'error' : 'hint'}>{values.description.length}/500</small>
          {errors.description && <small className="error">{errors.description}</small>}
        </label>

        <div className="row">
          <label className="field">
            <span>Status</span>
            <select value={values.status} onChange={set('status')}>
              <option value="todo">To do</option>
              <option value="in-progress">In progress</option>
              <option value="completed">Completed</option>
            </select>
          </label>
          <label className="field">
            <span>Priority</span>
            <select value={values.priority} onChange={set('priority')}>
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </label>
          <label className="field">
            <span>Due date <em>(optional)</em></span>
            <input type="date" value={values.dueDate} onChange={set('dueDate')} />
            {errors.dueDate && <small className="error">{errors.dueDate}</small>}
          </label>
        </div>

        {formError && <p className="form-error" role="alert">{formError}</p>}

        <div className="dialog-actions">
          <button type="button" className="btn btn-ghost" onClick={onClose}>Cancel</button>
          <button type="submit" className="btn btn-primary" disabled={saving}>
            {saving ? 'Saving…' : editing ? 'Save changes' : 'Create task'}
          </button>
        </div>
      </form>
    </div>
  );
}
