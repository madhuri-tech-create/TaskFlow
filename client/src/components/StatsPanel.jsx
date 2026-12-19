import { STATUS_LABELS } from '../utils/format';

const SEGMENTS = [
  { key: 'completed', className: 'seg-done' },
  { key: 'in-progress', className: 'seg-progress' },
  { key: 'todo', className: 'seg-todo' },
];

export default function StatsPanel({ stats, loading }) {
  if (!stats) {
    return <section className="panel stats-panel skeleton">{loading ? 'Loading statistics…' : 'Statistics unavailable'}</section>;
  }
  const { total, byStatus, byPriority, overdue, highPriorityOpen, completionRate } = stats;

  return (
    <section className="panel stats-panel" aria-label="Dashboard statistics">
      <div className="progress-block">
        <div className="progress-head">
          <h2>Overall progress</h2>
          <p className="progress-rate">
            <strong>{completionRate}%</strong> of {total} {total === 1 ? 'task' : 'tasks'} completed
          </p>
        </div>
        <div className="progress-bar" role="img" aria-label={`${completionRate}% completed`}>
          {total > 0 &&
            SEGMENTS.map(({ key, className }) =>
              byStatus[key] ? (
                <span key={key} className={className} style={{ flexGrow: byStatus[key] }} title={`${STATUS_LABELS[key]}: ${byStatus[key]}`} />
              ) : null
            )}
        </div>
        <ul className="legend">
          {SEGMENTS.map(({ key, className }) => (
            <li key={key}>
              <span className={`dot ${className}`} /> {STATUS_LABELS[key]} <b>{byStatus[key]}</b>
            </li>
          ))}
        </ul>
      </div>

      <dl className="figures">
        <div className={overdue ? 'figure alert' : 'figure'}>
          <dt>Overdue</dt>
          <dd>{overdue}</dd>
        </div>
        <div className="figure">
          <dt>High priority open</dt>
          <dd>{highPriorityOpen}</dd>
        </div>
        <div className="figure">
          <dt>High / Medium / Low</dt>
          <dd className="small">{byPriority.high} / {byPriority.medium} / {byPriority.low}</dd>
        </div>
      </dl>
    </section>
  );
}
