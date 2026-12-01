import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import api from '../services/api.js';
import Avatar from './Avatar.jsx';
import Icon from './Icon.jsx';

// Naya page add karna ho to yahan ek line add karein (sidebar) aur TABS mein (mobile)
const NAV = [
  { to: '/dashboard', icon: 'home', label: 'Dashboard' },
  { to: '/workouts', icon: 'dumbbell', label: 'Workouts' },
  { to: '/nutrition', icon: 'utensils', label: 'Nutrition' },
  { to: '/progress', icon: 'chart', label: 'Progress' },
  { to: '/goals', icon: 'target', label: 'Goals' },
  { to: '/reports', icon: 'file', label: 'Reports' },
];
const NAV_MORE = [
  { to: '/notifications', icon: 'bell', label: 'Alerts' },
  { to: '/settings', icon: 'settings', label: 'Settings' },
  { to: '/support', icon: 'help', label: 'Support' },
];
const TABS = [
  { to: '/dashboard', icon: 'home', label: 'Home' },
  { to: '/workouts', icon: 'dumbbell', label: 'Workouts' },
  { to: '/nutrition', icon: 'utensils', label: 'Nutrition' },
  { to: '/progress', icon: 'chart', label: 'Progress' },
  { to: '/profile', icon: 'user', label: 'Profile' },
];
const TITLES = {
  dashboard: 'Dashboard', workouts: 'Workouts', exercises: 'Exercise library', nutrition: 'Nutrition', progress: 'Progress',
  goals: 'Goals', reports: 'Reports', notifications: 'Alerts', settings: 'Settings', support: 'Support', profile: 'Profile', privacy: 'Privacy',
};

function Brand({ to }) {
  return <Link to={to} className="brand"><span className="brand-mark"><Icon name="bolt" size={20} /></span>Fitness Tracker</Link>;
}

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
      <Icon name="search" size={18} className="search-icon" />
      <input type="search" placeholder="Search people" aria-label="Search users" value={q} onChange={(e) => setQ(e.target.value)} />
      {results.length > 0 && (
        <ul className="search-results">
          {results.map((u) => (
            <li key={u._id}><Avatar user={u} size={30} /><span>{u.name} <span className="muted">@{u.username}</span></span></li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default function AppShell({ children }) {
  const { user, logout, theme, setTheme } = useAuth();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const seg = pathname.split('/')[1] || 'dashboard';
  const onLogout = async () => { await logout(); navigate('/login'); };

  // Login / Register apna layout khud lagate hain
  if (!user && (seg === 'login' || seg === 'register')) return <main>{children}</main>;

  // Logged-out par public pages (jaise Privacy)
  if (!user) {
    return (
      <>
        <header className="public-bar"><Brand to="/login" /><nav><Link to="/login">Log in</Link><Link to="/register" className="btn btn-primary btn-sm">Create account</Link></nav></header>
        <main className="container" data-wide="false">{children}</main>
      </>
    );
  }

  const toggle = (
    <button className="icon-btn" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
      aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'} title="Theme">
      <Icon name={theme === 'dark' ? 'sun' : 'moon'} size={18} />
    </button>
  );

  return (
    <div className="shell">
      <aside className="sidebar" aria-label="Sidebar">
        <Brand to="/dashboard" />
        <nav className="side-nav" aria-label="Main">
          <span className="side-label">Menu</span>
          {NAV.map((n) => <NavLink key={n.to} to={n.to} className="nav-link"><Icon name={n.icon} />{n.label}</NavLink>)}
          <span className="side-label">Account</span>
          {NAV_MORE.map((n) => <NavLink key={n.to} to={n.to} className="nav-link"><Icon name={n.icon} />{n.label}</NavLink>)}
        </nav>
        <div className="side-bottom">
          <Link to="/profile" className="user-card">
            <Avatar user={user} size={40} />
            <span><strong>{user.name}</strong><small>@{user.username}</small></span>
          </Link>
          <button className="nav-link nav-logout" onClick={onLogout}><Icon name="logout" />Log out</button>
        </div>
      </aside>

      <div className="shell-main">
        <header className="topbar">
          <div className="top-brand"><Brand to="/dashboard" /></div>
          <h2 className="top-title">{TITLES[seg] || 'Fitness Tracker'}</h2>
          <UserSearch />
          {toggle}
          <Link to="/notifications" className="icon-btn" aria-label="Notifications"><Icon name="bell" size={18} /></Link>
          <Link to="/profile" className="top-avatar" aria-label="Profile"><Avatar user={user} size={38} /></Link>
        </header>
        <main className="container" data-wide={seg === 'dashboard' ? 'true' : 'false'}>{children}</main>
      </div>

      <nav className="tabbar" aria-label="Main tabs">
        {TABS.map((t) => (
          <NavLink key={t.to} to={t.to} className="tab"><Icon name={t.icon} size={22} /><span>{t.label}</span></NavLink>
        ))}
      </nav>
    </div>
  );
}