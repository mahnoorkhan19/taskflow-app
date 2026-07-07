import { useTasks } from '../hooks/useTasks.js';

const priorityColor = { High: '#ef4444', Medium: '#f59e0b', Low: '#22c55e' };

export default function TaskCard({ task }) {
  const { toggleTask, deleteTask } = useTasks();

  return (
    <div className={'task-card' + (task.completed ? ' completed' : '')}>
      <label className="task-check">
        <input type="checkbox" checked={task.completed} onChange={() => toggleTask(task.id)} />
        <span className="checkmark" />
      </label>
      <div className="task-info">
        <p className="task-title">{task.title}</p>
        <div className="task-meta">
          <span className="tag">{task.category}</span>
          <span className="tag priority" style={{ color: priorityColor[task.priority], borderColor: priorityColor[task.priority] }}>
            {task.priority}
          </span>
          <span className="muted">{new Date(task.createdAt).toLocaleDateString()}</span>
        </div>
      </div>
      <button className="icon-btn" aria-label="Delete task" onClick={() => deleteTask(task.id)}>🗑</button>
    </div>
  );
}
