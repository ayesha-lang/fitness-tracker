import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { listWorkouts } from '../../services/workoutService.js';
import { getError } from '../../services/api.js';
import { niceDate } from '../../utils/format.js';
import Banner from '../../components/Banner.jsx';
import Empty from '../../components/Empty.jsx';
import Alert from '../../components/Alert.jsx';
import TypeIcon from '../../components/TypeIcon.jsx';
import banner from '../../assets/img/workouts.svg';

const TYPES = ['all', 'strength', 'cardio', 'flexibility', 'other'];

export default function WorkoutList() {
  const [type, setType] = useState('all');
  const [items, setItems] = useState(null);
  const [msg, setMsg] = useState(null);

  useEffect(() => {
    setItems(null);
    listWorkouts(type === 'all' ? {} : { type })
      .then(setItems)
      .catch((e) => { setMsg({ type: 'error', text: getError(e).message }); setItems([]); });
  }, [type]);

  return (
    <>
      <Banner image={banner} title="Workouts" subtitle="Log and review your training">
        <Link to="/workouts/new" className="btn btn-primary">+ New workout</Link>
      </Banner>
      <div className="row">
        <Link to="/exercises" className="btn btn-ghost">Exercise library</Link>
      </div>
      <div className="pills" role="tablist" aria-label="Filter by type">
        {TYPES.map((t) => (
          <button key={t} className={`pill ${type === t ? 'on' : ''}`} onClick={() => setType(t)} aria-pressed={type === t}>{t}</button>
        ))}
      </div>
      <Alert msg={msg} />
      {items === null ? <p className="muted center-text">Loading...</p> : items.length === 0 ? (
        <Empty text="No workouts yet."><Link to="/workouts/new" className="btn btn-primary">Log your first workout</Link></Empty>
      ) : (
        <div className="stack">
          {items.map((w) => (
            <Link key={w._id} to={`/workouts/${w._id}`} className="summary-row link-row">
              <TypeIcon name={w.type} />
              <div className="body">
                <strong>{w.title}</strong>
                <p className="muted">{niceDate(w.date)}{w.durationMin ? ` - ${w.durationMin} min` : ''}{w.caloriesBurned ? ` - ${w.caloriesBurned} kcal` : ''}</p>
              </div>
              <span className="chip chip-purple">{w.type}</span>
            </Link>
          ))}
        </div>
      )}
    </>
  );
}
