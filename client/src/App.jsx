import { useCallback, useEffect, useState } from 'react';
import { api } from './api/client';
import StatsPanel from './components/StatsPanel';
import FilterBar from './components/FilterBar';
import TaskCard from './components/TaskCard';
import TaskForm from './components/TaskForm';
import ConfirmDialog from './components/ConfirmDialog';
import Toast from './components/Toast';

const DEFAULT_FILTERS = { status: '', priority: '', sort: 'createdAt', order: 'desc' };

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [stats, setStats] = useState(null);
  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [busyId, setBusyId] = useState(null);
  const [formTask, setFormTask] = useState(undefined); // undefined = closed, null = new, object = edit
  const [toDelete, setToDelete] = useState(null);
  const [toast, setToast] = useState(null);

  const notify = (message, type = 'success') => setToast({ message, type });
  const dismissToast = useCallback(() => setToast(null), []);

  // Debounce the search box so we don't call the API on every keystroke.
  useEffect(() => {
    const t = setTimeout(() => setDebouncedSearch(search), 300);
    return () => clearTimeout(t);
  }, [search]);

  const loadStats = useCallback(async () => {
    try {
      setStats((await api.getStats()).data);
    } catch {
      setStats(null);
    }
  }, []);

  const loadTasks = useCallback(async () => {
    setLoading(true);
    try {
      const res = await api.getTasks({ ...filters, search: debouncedSearch });
      setTasks(res.data);
      setLoadError('');
    } catch (err) {
      setLoadError(err.message);
    } finally {
      setLoading(false);
    }
  }, [filters, debouncedSearch]);

  useEffect(() => { loadTasks(); }, [loadTasks]);
  useEffect(() => { loadStats(); }, [loadStats]);

  const refresh = () => Promise.all([loadTasks(), loadStats()]);

  async function saveTask(data) {
    if (formTask) {
      await api.updateTask(formTask._id, data);
      notify('Task updated');
    } else {
      await api.createTask(data);
      notify('Task created');
    }
    setFormTask(undefined);
    await refresh();
  }

  async function run(task, action, message) {
    setBusyId(task._id);
    try {
      await action();
      notify(message);
      await refresh();
    } catch (err) {
      notify(err.message, 'error');
    } finally {
      setBusyId(null);
    }
  }

  const toggleComplete = (task) =>
    run(task, () => api.setCompleted(task._id, task.status !== 'completed'),
      task.status === 'completed' ? 'Task reopened' : 'Task completed');

  const changeStatus = (task, status) =>
    run(task, () => api.updateTask(task._id, { status }), 'Status updated');

  async function confirmDelete() {
    setBusyId(toDelete._id);
    try {
      await api.deleteTask(toDelete._id);
      notify('Task deleted');
      setToDelete(null);
      await refresh();
    } catch (err) {
      notify(err.message, 'error');
      setToDelete(null);
    } finally {
      setBusyId(null);
    }
  }

  const hasFilters = Boolean(filters.status || filters.priority || search);
  const resetFilters = () => { setFilters(DEFAULT_FILTERS); setSearch(''); };

  return (
    <div className="app">
      <header className="topbar">
        <div className="brand">
          <span className="brand-mark" aria-hidden="true">T</span>
          <div>
            <h1>TaskFlow</h1>
            <p>Plan it, track it, finish it.</p>
          </div>
        </div>
        <button type="button" className="btn btn-primary" onClick={() => setFormTask(null)}>
          + New task
        </button>
      </header>

      <main>
        <StatsPanel stats={stats} loading={loading} />

        <FilterBar
          filters={filters}
          search={search}
          onSearch={setSearch}
          onChange={(patch) => setFilters((f) => ({ ...f, ...patch }))}
          onReset={resetFilters}
          hasFilters={hasFilters}
        />

        {loadError ? (
          <div className="state state-error" role="alert">
            <p>{loadError}</p>
            <button type="button" className="btn btn-quiet" onClick={refresh}>Try again</button>
          </div>
        ) : loading && tasks.length === 0 ? (
          <div className="state">Loading tasks…</div>
        ) : tasks.length === 0 ? (
          <div className="state">
            {hasFilters ? (
              <>
                <p>No tasks match your search or filters.</p>
                <button type="button" className="btn btn-quiet" onClick={resetFilters}>Clear filters</button>
              </>
            ) : (
              <>
                <p>You have no tasks yet.</p>
                <button type="button" className="btn btn-primary" onClick={() => setFormTask(null)}>Create your first task</button>
              </>
            )}
          </div>
        ) : (
          <ul className="task-list" aria-busy={loading}>
            {tasks.map((task) => (
              <TaskCard
                key={task._id}
                task={task}
                busy={busyId === task._id}
                onToggle={toggleComplete}
                onStatusChange={changeStatus}
                onEdit={setFormTask}
                onDelete={setToDelete}
              />
            ))}
          </ul>
        )}
      </main>

      {formTask !== undefined && (
        <TaskForm task={formTask} onSubmit={saveTask} onClose={() => setFormTask(undefined)} />
      )}
      {toDelete && (
        <ConfirmDialog
          title="Delete this task?"
          message={`"${toDelete.title}" will be permanently removed.`}
          confirmLabel="Delete task"
          busy={busyId === toDelete._id}
          onConfirm={confirmDelete}
          onCancel={() => setToDelete(null)}
        />
      )}
      <Toast toast={toast} onDismiss={dismissToast} />
    </div>
  );
}
