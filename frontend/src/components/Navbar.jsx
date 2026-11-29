
import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import api from '../services/api.js';
import Avatar from './Avatar.jsx';
 
function UserSearch() {
  const [q, setQ] = useState('');
  const [results, setResults] = useState([]);
  const timer = useRef();
 
  useEffect(() => {
    clearTimeout(timer.current);
    if (q.trim().length < 2) { setResults([]); return; }
    timer.current = setTimeout(() => {
      api.get('/users/search', { params: { q } }).then((r) => setResults(r.data.data)).catch(() => setResults([]));
    }, 300); // debounce
    return () => clearTimeout(timer.current);
  }, [q]);
 
  return (
    <div className="search">
      <input type="search" placeholder="Search users" aria-label="Search users" value={q} onChange={(e) => setQ(e.target.value)} />
      {results.length > 0 && (
        <ul className="search-results">
          {results.map((u) => (
            <li key={u._id}><Avatar user={u} size={28} /><span>{u.name} <span className="muted">@{u.username}</span></span></li>
          ))}
        </ul>
      )}
    </div>
  );
}
 
// Mobile par neeche wali tab bar. Members 2-4: apna tab isi list mein rakhein.
const TABS = [
  { to: '/dashboard', icon: '🏠', label: 'Home' },
  { to: '/workouts', icon: '🏋️', label: 'Workouts' },
  { to: '/nutrition', icon: '🥗', label: 'Nutrition' },
  { to: '/progress', icon: '📈', label: 'Progress' },
  { to: '/profile', icon: '👤', label: 'Profile' },
];
 
export default function Navbar() {
  const { user, logout, theme, setTheme } = useAuth();
  const navigate = useNavigate();
  const onLogout = async () => { await logout(); navigate('/login'); };
 
  return (
    <>
      <header className="navbar">
        <Link to={user ? '/dashboard' : '/login'} className="brand">FitPilot</Link>
        <button className="btn btn-ghost theme-btn" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'} title="Theme">{theme === 'dark' ? '☀️' : '🌙'}</button>
        {user ? (
          <>
            <nav className="nav-desktop" aria-label="Main">
              <NavLink to="/dashboard">Dashboard</NavLink>
              <NavLink to="/workouts">Workouts</NavLink>
              <NavLink to="/nutrition">Nutrition</NavLink>
              <NavLink to="/progress">Progress</NavLink>
              <NavLink to="/notifications">Alerts</NavLink>
              <NavLink to="/settings">Settings</NavLink>
              <NavLink to="/support">Support</NavLink>
            </nav>
            <UserSearch />
            <Link to="/profile" className="nav-user nav-desktop" aria-label="Profile"><Avatar user={user} size={34} /></Link>
            <button className="btn btn-ghost nav-desktop" onClick={onLogout}>Log out</button>
          </>
        ) : (
          <nav aria-label="Account"><NavLink to="/login">Log in</NavLink><NavLink to="/register">Create account</NavLink></nav>
        )}
      </header>
 
      {user && (
        <nav className="tabbar" aria-label="Main tabs">
          {TABS.map((t) => (
            <NavLink key={t.to} to={t.to} className="tab">
              <span className="tab-icon" aria-hidden="true">{t.icon}</span>
              <span>{t.label}</span>
            </NavLink>
          ))}
        </nav>
      )}
    </>
  );
}