import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { listExercises } from '../../services/workoutService.js';
import { getError } from '../../services/api.js';
import Empty from '../../components/Empty.jsx';
import Alert from '../../components/Alert.jsx';
import TypeIcon from '../../components/TypeIcon.jsx';

const GROUPS = ['all', 'chest', 'back', 'legs', 'shoulders', 'arms', 'core', 'full body'];

export default function ExerciseLibrary() {
  const [q, setQ] = useState('');
  const [group, setGroup] = useState('all');
  const [items, setItems] = useState(null);
  const [open, setOpen] = useState(null);
  const [msg, setMsg] = useState(null);

  useEffect(() => {
    const t = setTimeout(() => {
      listExercises({ q: q || undefined, muscleGroup: group === 'all' ? undefined : group })
        .then(setItems).catch((e) => { setMsg({ type: 'error', text: getError(e).message }); setItems([]); });
    }, 250);
    return () => clearTimeout(t);
  }, [q, group]);

  return (
    <>
      <section className="card">
        <h1>Exercise library</h1>
        <p className="muted">Tap an exercise to see how to do it.</p>
        <div className="field"><label htmlFor="q" className="visually-hidden">Search exercises</label>
          <input id="q" type="search" placeholder="Search exercises" value={q} onChange={(e) => setQ(e.target.value)} /></div>
      </section>
      <div className="pills">{GROUPS.map((g) => <button key={g} className={`pill ${group === g ? 'on' : ''}`} onClick={() => setGroup(g)} aria-pressed={group === g}>{g}</button>)}</div>
      <Alert msg={msg} />
      {items === null ? <p className="muted center-text">Loading...</p> : items.length === 0 ? (
        <Empty text="No exercises found. If the list is empty, run: npm run seed (in the backend folder)." />
      ) : (
        <div className="stack">
          {items.map((e) => (
            <button key={e._id} className="summary-row link-row as-button" onClick={() => setOpen(open === e._id ? null : e._id)} aria-expanded={open === e._id}>
              <TypeIcon name={e.category} />
              <div className="body"><strong>{e.name}</strong>
                <p className="muted">{e.muscleGroup} - {e.equipment}</p>
                {open === e._id && <p>{e.instructions || 'No instructions yet.'}</p>}
              </div>
              <span className="chip chip-blue">{e.category}</span>
            </button>
          ))}
        </div>
      )}
      <Link to="/workouts/new" className="btn btn-primary">Start a workout</Link>
    </>
  );
}