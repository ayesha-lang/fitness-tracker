
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getDashboard } from '../../services/progressService.js';
import { getError } from '../../services/api.js';
import { useAuth } from '../../context/AuthContext.jsx';
import { niceDate, toDisplayWeight, weightUnit } from '../../utils/format.js';
import Alert from '../../components/Alert.jsx';
import ProgressBar from '../../components/ProgressBar.jsx';
import Icon from '../../components/Icon.jsx';
import Ring from '../../components/Ring.jsx';

function Kpi({ icon, tone, label, value, sub }) {
  return (
    <div className="kpi card">
      <span className={`icon-tile tile-${tone}`}><Icon name={icon} size={20} /></span>
      <div><p className="kpi-label">{label}</p><strong className="kpi-value">{value}</strong><p className="kpi-sub">{sub}</p></div>
    </div>
  );
}

function Skeleton() {
  return (
    <>
      <div className="kpi-grid">{[0, 1, 2, 3].map((i) => <div key={i} className="card skeleton" style={{ height: 96 }} />)}</div>
      <div className="dash-grid">
        <div className="stack-lg"><div className="card skeleton" style={{ height: 210 }} /><div className="card skeleton" style={{ height: 220 }} /></div>
        <div className="stack-lg"><div className="card skeleton" style={{ height: 180 }} /><div className="card skeleton" style={{ height: 160 }} /></div>
      </div>
    </>
  );
}

export default function MainDashboard() {
  const { user } = useAuth();
  const units = user.preferences?.units;
  const [d, setD] = useState(null);
  const [msg, setMsg] = useState(null);

  useEffect(() => { getDashboard().then(setD).catch((e) => setMsg({ type: 'error', text: getError(e).message })); }, []);

  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';
  const unread = d?.unreadNotifications || 0;

  const cal = d?.today.nutrition.totals.calories || 0;
  const target = d?.today.nutrition.target || 0;
  const left = Math.max(0, target - cal);

  return (
    <>
      <header className="page-head">
        <div>
          <p className="muted">{greeting}</p>
          <h1>Hey, {user.name.split(' ')[0]}</h1>
        </div>
        <div className="row">
          {unread > 0 && <Link to="/notifications" className="chip chip-purple">{unread} unread alert{unread === 1 ? '' : 's'}</Link>}
          <Link to="/workouts/new" className="btn btn-primary"><Icon name="plus" size={18} />Log workout</Link>
        </div>
      </header>
      <Alert msg={msg} />

      {!d ? (msg ? null : <Skeleton />) : (
        <>
          <section className="kpi-grid" aria-label="Key numbers">
            <Kpi icon="dumbbell" tone="purple" label="Workouts" value={d.weekWorkouts} sub="last 7 days" />
            <Kpi icon="flame" tone="green" label="Calories today" value={cal.toLocaleString()} sub={target ? `of ${target.toLocaleString()} kcal` : 'set a target'} />
            <Kpi icon="activity" tone="orange" label="Weight" value={d.latestWeightKg != null ? `${toDisplayWeight(d.latestWeightKg, units)} ${weightUnit(units)}` : '--'} sub={d.latestWeightKg != null ? 'latest entry' : 'log a measurement'} />
            <Kpi icon="target" tone="blue" label="Active goals" value={d.goals.length} sub={d.goals.length ? 'keep going' : 'create one'} />
          </section>

          <div className="dash-grid">
            <div className="stack-lg">
              <section className="card card-hero today">
                <div className="today-text">
                  <span className="chip chip-light"><span className="live-dot" />Today</span>
                  <h2>{d.today.workouts.count ? `${d.today.workouts.count} workout${d.today.workouts.count === 1 ? '' : 's'} done, ${d.today.workouts.minutes} min` : 'No workout yet today'}</h2>
                  <p>{target ? `${left.toLocaleString()} kcal left in today's budget.` : 'Set a calorie target to see your daily budget.'}</p>
                  <div className="row">
                    <Link to="/workouts/new" className="btn btn-light">Start workout</Link>
                    <Link to="/nutrition/add" className="btn btn-outline-light">Log meal</Link>
                  </div>
                </div>
                <Ring value={cal} max={target} label={cal.toLocaleString()} sub={target ? `/ ${target.toLocaleString()} kcal` : 'kcal'} />
              </section>

              <section className="card">
                <div className="row between"><h2>Daily summary</h2><Link to="/progress">View all</Link></div>
                <div className="stack">
                  <Link to="/workouts" className="summary-row link-row">
                    <div className="icon-tile tile-purple"><Icon name="dumbbell" /></div>
                    <div className="body"><strong>Workout</strong>
                      <p className="muted">{d.today.workouts.count ? `${d.today.workouts.count} done - ${d.today.workouts.minutes} min` : 'Nothing logged today'}</p></div>
                    <span className="chip chip-purple">Plan</span>
                  </Link>
                  <Link to="/nutrition" className="summary-row link-row">
                    <div className="icon-tile tile-green"><Icon name="utensils" /></div>
                    <div className="body"><strong>Nutrition</strong>
                      <p className="muted">{cal} / {target} kcal</p>
                      <ProgressBar value={cal} max={target} label="Calories today" color="var(--success)" /></div>
                    <span className="chip chip-green">Nutrition</span>
                  </Link>
                  <Link to="/progress" className="summary-row link-row">
                    <div className="icon-tile tile-orange"><Icon name="chart" /></div>
                    <div className="body"><strong>Progress</strong><p className="muted">Charts and measurements</p></div>
                    <span className="chip chip-orange">Track</span>
                  </Link>
                </div>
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
            </div>

            <div className="stack-lg">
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
                <h2>Quick actions</h2>
                <div className="quick-actions">
                  {[['/workouts/new', 'dumbbell', 'New workout'], ['/nutrition/add', 'utensils', 'Log a meal'], ['/progress/new', 'activity', 'Add measurement'], ['/reports', 'file', 'View reports']].map(([to, ic, t]) => (
                    <Link key={to} to={to} className="qa"><span className="icon-tile tile-purple"><Icon name={ic} size={18} /></span>{t}<Icon name="arrow" size={16} className="qa-arrow" /></Link>
                  ))}
                </div>
              </section>
            </div>
          </div>
        </>
      )}
    </>
  );
}