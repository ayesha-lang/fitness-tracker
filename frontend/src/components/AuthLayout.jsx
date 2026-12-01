import { Link } from 'react-router-dom';
import Icon from './Icon.jsx';

const points = [
  ['dumbbell', 'Log workouts', 'Sets, reps and weight for every session'],
  ['utensils', 'Track nutrition', 'Calories and macros, meal by meal'],
  ['chart', 'See your progress', 'Charts, goals and weekly reports'],
];

// Login / Register ke liye split-screen layout
export default function AuthLayout({ children }) {
  return (
    <div className="auth-shell">
      <aside className="auth-aside">
        <Link to="/login" className="brand"><span className="brand-mark"><Icon name="bolt" size={20} /></span>Fitness Tracker</Link>
        <div className="auth-copy">
          <h2>Train smarter.<br />Eat better.<br /><span className="grad-text">See real progress.</span></h2>
          <p>One place for your workouts, meals, body stats and goals.</p>
          <ul className="auth-points">
            {points.map(([icon, t, s]) => (
              <li key={t}><span className="icon-tile tile-purple"><Icon name={icon} size={20} /></span><span><strong>{t}</strong><small>{s}</small></span></li>
            ))}
          </ul>
        </div>
        <div className="auth-float" aria-hidden="true">
          <span className="chip chip-green"><span className="live-dot" />This week</span>
          <strong>4 workouts</strong>
          <small>1,860 kcal today · on target</small>
        </div>
      </aside>
      <section className="auth-main"><div className="auth-form">{children}</div></section>
    </div>
  );
}