import { useTasks } from '../hooks/useTasks.js';

const priorityColor = { High: '#ef4444', Medium: '#f59e0b', Low: '#22c55e' };

export default function Analytics() {
  const { stats } = useTasks();
  const maxPriority = Math.max(1, ...stats.byPriority.map(p => p.count));

  return (
    <div className="page">
      <div className="page-head">
        <div>
          <h1>Analytics</h1>
          <p className="muted">Task breakdown by priority and category.</p>
        </div>
      </div>

      <div className="panel">
        <h2>By priority</h2>
        <div className="bar-chart">
          {stats.byPriority.map(p => (
            <div className="bar-row" key={p.priority}>
              <span className="bar-label">{p.priority}</span>
              <div className="bar-track">
                <div
                  className="bar-fill"
                  style={{ width: `${(p.count / maxPriority) * 100}%`, background: priorityColor[p.priority] }}
                />
              </div>
              <span className="bar-value">{p.count}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="panel">
        <h2>By category</h2>
        <div className="category-grid">
          {stats.byCategory.map(c => {
            const pct = c.total ? Math.round((c.completed / c.total) * 100) : 0;
            return (
              <div className="category-card" key={c.category}>
                <div className="category-head">
                  <strong>{c.category}</strong>
                  <span className="muted">{c.completed}/{c.total}</span>
                </div>
                <div className="progress-track">
                  <div className="progress-fill" style={{ width: `${pct}%` }} />
                </div>
              </div>
            );
          })}
          {stats.byCategory.length === 0 && <p className="muted">No data yet.</p>}
        </div>
      </div>

      <div className="panel">
        <h2>Summary</h2>
        <p>
          You've completed <strong>{stats.completed}</strong> out of <strong>{stats.total}</strong> tasks
          ({stats.completionRate}% completion rate). Keep it up!
        </p>
      </div>
    </div>
  );
}
