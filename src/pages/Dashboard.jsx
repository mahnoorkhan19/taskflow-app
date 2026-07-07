import { useState } from 'react';
import { useTasks } from '../hooks/useTasks.js';
import StatCard from '../components/StatCard.jsx';
import TaskCard from '../components/TaskCard.jsx';
import TaskForm from '../components/TaskForm.jsx';

export default function Dashboard() {
  const { tasks, stats } = useTasks();
  const [showForm, setShowForm] = useState(false);
  const recent = [...tasks].sort((a, b) => b.createdAt - a.createdAt).slice(0, 5);

  return (
    <div className="page">
      <div className="page-head">
        <div>
          <h1>Dashboard</h1>
          <p className="muted">Welcome back — here's what's happening today.</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowForm(true)}>+ New task</button>
      </div>

      <div className="stat-grid">
        <StatCard label="Total tasks" value={stats.total} />
        <StatCard label="Completed" value={stats.completed} accent="#22c55e" />
        <StatCard label="Pending" value={stats.pending} accent="#f59e0b" />
        <StatCard label="Completion rate" value={`${stats.completionRate}%`} accent="#6d5efc" />
      </div>

      <div className="panel">
        <h2>Recent tasks</h2>
        <div className="task-list">
          {recent.length === 0 && <p className="muted">No tasks yet. Add your first one!</p>}
          {recent.map(task => <TaskCard key={task.id} task={task} />)}
        </div>
      </div>

      {showForm && (
        <div className="modal-overlay open" onClick={(e) => e.target === e.currentTarget && setShowForm(false)}>
          <div className="modal">
            <div className="modal-header">
              <h3>New task</h3>
              <button className="modal-close" onClick={() => setShowForm(false)}>&times;</button>
            </div>
            <div className="modal-body">
              <TaskForm onClose={() => setShowForm(false)} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
