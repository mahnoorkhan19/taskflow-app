import { createContext, useState, useEffect, useMemo, useCallback } from 'react';

export const TaskContext = createContext(null);

const STORAGE_KEY = 'taskflow-tasks';

const seedTasks = [
  { id: crypto.randomUUID(), title: 'Design landing page wireframes', category: 'Design', priority: 'High', completed: true, createdAt: Date.now() - 86400000 * 4 },
  { id: crypto.randomUUID(), title: 'Set up CI/CD pipeline', category: 'DevOps', priority: 'Medium', completed: true, createdAt: Date.now() - 86400000 * 3 },
  { id: crypto.randomUUID(), title: 'Write API documentation', category: 'Docs', priority: 'Low', completed: false, createdAt: Date.now() - 86400000 * 2 },
  { id: crypto.randomUUID(), title: 'Fix responsive nav bug', category: 'Bug', priority: 'High', completed: false, createdAt: Date.now() - 86400000 },
  { id: crypto.randomUUID(), title: 'Review pull request #42', category: 'Review', priority: 'Medium', completed: false, createdAt: Date.now() },
];

function loadTasks() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : seedTasks;
  } catch {
    return seedTasks;
  }
}

export function TaskProvider({ children }) {
  const [tasks, setTasks] = useState(loadTasks);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks]);

  const addTask = useCallback((task) => {
    setTasks(prev => [
      { id: crypto.randomUUID(), completed: false, createdAt: Date.now(), ...task },
      ...prev,
    ]);
  }, []);

  const toggleTask = useCallback((id) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  }, []);

  const deleteTask = useCallback((id) => {
    setTasks(prev => prev.filter(t => t.id !== id));
  }, []);

  const updateTask = useCallback((id, updates) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, ...updates } : t));
  }, []);

  const stats = useMemo(() => {
    const total = tasks.length;
    const completed = tasks.filter(t => t.completed).length;
    const pending = total - completed;
    const byPriority = ['High', 'Medium', 'Low'].map(p => ({
      priority: p,
      count: tasks.filter(t => t.priority === p).length,
    }));
    const byCategory = [...new Set(tasks.map(t => t.category))].map(c => ({
      category: c,
      total: tasks.filter(t => t.category === c).length,
      completed: tasks.filter(t => t.category === c && t.completed).length,
    }));
    return { total, completed, pending, completionRate: total ? Math.round((completed / total) * 100) : 0, byPriority, byCategory };
  }, [tasks]);

  const value = { tasks, addTask, toggleTask, deleteTask, updateTask, stats };

  return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>;
}
