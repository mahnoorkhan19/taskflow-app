import { useState } from 'react';
import { useTasks } from '../hooks/useTasks.js';

const CATEGORIES = ['Design', 'DevOps', 'Docs', 'Bug', 'Review', 'Feature'];
const PRIORITIES = ['High', 'Medium', 'Low'];

export default function TaskForm({ onClose }) {
  const { addTask } = useTasks();
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [priority, setPriority] = useState('Medium');
  const [error, setError] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    if (!title.trim()) {
      setError('Task title is required');
      return;
    }
    addTask({ title: title.trim(), category, priority });
    setTitle('');
    setError('');
    onClose?.();
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <div className="field">
        <label htmlFor="title">Task title</label>
        <input
          id="title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="e.g. Refactor auth module"
          autoFocus
        />
        {error && <span className="error-msg">{error}</span>}
      </div>
      <div className="field-row">
        <div className="field">
          <label htmlFor="category">Category</label>
          <select id="category" value={category} onChange={(e) => setCategory(e.target.value)}>
            {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
        <div className="field">
          <label htmlFor="priority">Priority</label>
          <select id="priority" value={priority} onChange={(e) => setPriority(e.target.value)}>
            {PRIORITIES.map(p => <option key={p} value={p}>{p}</option>)}
          </select>
        </div>
      </div>
      <div className="form-actions">
        {onClose && <button type="button" className="btn btn-outline" onClick={onClose}>Cancel</button>}
        <button type="submit" className="btn btn-primary">Add task</button>
      </div>
    </form>
  );
}
