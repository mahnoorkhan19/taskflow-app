import { useState, useMemo } from 'react';
import { useTasks } from '../hooks/useTasks.js';
import TaskCard from '../components/TaskCard.jsx';
import TaskForm from '../components/TaskForm.jsx';

export default function Tasks() {
  const { tasks } = useTasks();
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');
  const [sortBy, setSortBy] = useState('newest');

  const filtered = useMemo(() => {
    let result = tasks.filter(t => t.title.toLowerCase().includes(search.toLowerCase()));
    if (filter === 'active') result = result.filter(t => !t.completed);
    if (filter === 'completed') result = result.filter(t => t.completed);
    result = [...result].sort((a, b) => {
      if (sortBy === 'newest') return b.createdAt - a.createdAt;
      if (sortBy === 'oldest') return a.createdAt - b.createdAt;
      if (sortBy === 'priority') {
        const order = { High: 0, Medium: 1, Low: 2 };
        return order[a.priority] - order[b.priority];
      }
      return 0;
    });
    return result;
  }, [tasks, search, filter, sortBy]);

  return (
    <div className="page">
      <div className="page-head">
        <div>
          <h1>Tasks</h1>
          <p className="muted">{filtered.length} of {tasks.length} tasks</p>
        </div>
      </div>

      <div className="panel">
        <TaskForm />
      </div>

      <div className="toolbar">
        <input
          className="search-input"
          placeholder="Search tasks..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <div className="filter-group">
          {['all', 'active', 'completed'].map(f => (
            <button
              key={f}
              className={'filter-btn' + (filter === f ? ' active' : '')}
              onClick={() => setFilter(f)}
            >
              {f[0].toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>
        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
          <option value="newest">Newest first</option>
          <option value="oldest">Oldest first</option>
          <option value="priority">By priority</option>
        </select>
      </div>

      <div className="task-list">
        {filtered.length === 0 && <p className="muted">No tasks match your filters.</p>}
        {filtered.map(task => <TaskCard key={task.id} task={task} />)}
      </div>
    </div>
  );
}
