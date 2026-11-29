// Asli dashboard (workouts + nutrition + progress + goals ek jagah)
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getDashboard } from '../../services/progressService.js';
import { getError } from '../../services/api.js';
import { useAuth } from '../../context/AuthContext.jsx';
import { niceDate, toDisplayWeight, weightUnit } from '../../utils/format.js';
import Avatar from '../../components/Avatar.jsx';
import Alert from '../../components/Alert.jsx';
import ProgressBar from '../../components/ProgressBar.jsx';
import hero from '../../assets/img/hero.svg';
import imgWorkouts from '../../assets/img/workouts.svg';
import imgNutrition from '../../assets/img/nutrition.svg';
import imgProgress from '../../assets/img/progress.svg';
import imgGoals from '../../assets/img/goals.svg';

export default function MainDashboard() {
  const { user } = useAuth();
  const units = user.preferences?.units;
  const [d, setD] = useState(null);
  const [msg, setMsg] = useState(null);

  useEffect(() => { getDashboard().then(setD).catch((e) => setMsg({ type: 'error', text: getError(e).message })); }, []);

  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';
  const unread = d?.unreadNotifications || 0;

  return (
    <>
      <header className="greet">
        <Link to="/profile" aria-label="Profile"><Avatar user={user} size={52} /></Link>
        <div className="greet-text"><p className="muted">{greeting}</p><h1>Hey, {user.name.split(' ')[0]}</h1></div>
        <Link to="/notifications" className="bell" aria-label={`Notifications${unread ? `, ${unread} unread` : ''}`}>
          🔔{unread > 0 && <span className="bell-dot" />}
        </Link>
      </header>
      <Alert msg={msg} />

      <section className="hero-img"><img src={hero} alt="" /></section>

      <nav className="quick" aria-label="Quick links">
        {[['/workouts', imgWorkouts, 'Workouts'], ['/nutrition', imgNutrition, 'Nutrition'], ['/progress', imgProgress, 'Progress'], ['/goals', imgGoals, 'Goals']].map(([to, img, label]) => (
          <Link key={to} to={to} className="quick-card"><img src={img} alt="" /><span>{label}</span></Link>
        ))}
      </nav>

      {!d ? (!msg && <p className="muted center-text">Loading...</p>) : (
        <>
          <section className="card card-hero agent-card">
            <span className="chip chip-green"><span className="live-dot" />This week</span>
            <h2>{d.weekWorkouts} workout{d.weekWorkouts === 1 ? '' : 's'} in the last 7 days</h2>
            <p className="muted">{d.latestWeightKg != null ? `Latest weight: ${toDisplayWeight(d.latestWeightKg, units)} ${weightUnit(units)}` : 'Add a measurement to track your weight.'}</p>
          </section>

          <section className="card">
            <h2>Daily Summary</h2>
            <div className="stack">
              <Link to="/workouts" className="summary-row link-row">
                <div className="icon-tile tile-purple" aria-hidden="true">🏋️</div>
                <div className="body"><strong>Workout</strong>
                  <p className="muted">{d.today.workouts.count ? `${d.today.workouts.count} done - ${d.today.workouts.minutes} min` : 'Nothing logged today'}</p></div>
                <span className="chip chip-purple">Plan</span>
              </Link>
              <Link to="/nutrition" className="summary-row link-row">
                <div className="icon-tile tile-green" aria-hidden="true">🥗</div>
                <div className="body"><strong>Nutrition</strong>
                  <p className="muted">{d.today.nutrition.totals.calories} / {d.today.nutrition.target} kcal</p>
                  <ProgressBar value={d.today.nutrition.totals.calories} max={d.today.nutrition.target} label="Calories today" color="var(--success)" /></div>
                <span className="chip chip-green">Nutrition</span>
              </Link>
              <Link to="/progress" className="summary-row link-row">
                <div className="icon-tile tile-orange" aria-hidden="true">📈</div>
                <div className="body"><strong>Progress</strong><p className="muted">Charts and measurements</p></div>
                <span className="chip chip-orange">Track</span>
              </Link>
            </div>
          </section>

          <section className="card">
            <div className="row between"><h2>Goals</h2><Link to="/goals">Manage</Link></div>
            {d.goals.length === 0 ? <p className="muted">No active goals. <Link to="/goals">Create one</Link>.</p> : (
              <div className="stack">
                {d.goals.map((g) => (
                  <div key={g._id}><div className="row between"><strong>{g.title}</strong><span className="muted">{g.progressPct}%</span></div><ProgressBar value={g.progressPct} label={g.title} /></div>
                ))}
              </div>
            )}
          </section>

          <section className="card">
            <div className="row between"><h2>Recent workouts</h2><Link to="/workouts/new">+ New</Link></div>
            {d.recentWorkouts.length === 0 ? <p className="muted">No workouts yet.</p> : (
              <ul className="timeline">
                {d.recentWorkouts.map((w) => (
                  <li key={w._id}><Link to={`/workouts/${w._id}`}><strong>{w.title}</strong></Link><p className="muted">{niceDate(w.date)}{w.durationMin ? ` - ${w.durationMin} min` : ''}</p></li>
                ))}
              </ul>
            )}
          </section>
        </>
      )}
    </>
  );
}