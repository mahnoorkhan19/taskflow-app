import { NavLink } from 'react-router-dom';

const links = [
  { to: '/', label: 'Dashboard', icon: '🏠', end: true },
  { to: '/tasks', label: 'Tasks', icon: '✅' },
  { to: '/analytics', label: 'Analytics', icon: '📊' },
];

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <span className="logo-dot" /> TaskFlow
      </div>
      <nav className="sidebar-nav">
        {links.map(link => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.end}
            className={({ isActive }) => 'sidebar-link' + (isActive ? ' active' : '')}
          >
            <span>{link.icon}</span> {link.label}
          </NavLink>
        ))}
      </nav>
      <div className="sidebar-footer">
        <p>TaskFlow v1.0</p>
        <p className="muted">Frontend Application Project</p>
      </div>
    </aside>
  );
}
