import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { deleteWorkout, getWorkout } from '../../services/workoutService.js';
import { getError } from '../../services/api.js';
import { useAuth } from '../../context/AuthContext.jsx';
import { niceDate, toDisplayWeight, weightUnit } from '../../utils/format.js';
import Alert from '../../components/Alert.jsx';

export default function WorkoutDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const units = user.preferences?.units;
  const [w, setW] = useState(null);
  const [msg, setMsg] = useState(null);
  const [confirm, setConfirm] = useState(false);

  useEffect(() => { getWorkout(id).then(setW).catch((e) => setMsg({ type: 'error', text: getError(e).message })); }, [id]);

  const remove = async () => {
    try { await deleteWorkout(id); navigate('/workouts', { replace: true }); }
    catch (e) { setMsg({ type: 'error', text: getError(e).message }); }
  };

  if (!w) return <><Alert msg={msg} />{!msg && <p className="muted center-text">Loading...</p>}<Link to="/workouts">Back to workouts</Link></>;

  return (
    <>
      <section className="card card-hero">
        <span className="chip chip-purple">{w.type}</span>
        <h1>{w.title}</h1>
        <p className="muted">{niceDate(w.date)}{w.durationMin ? ` - ${w.durationMin} min` : ''}{w.caloriesBurned ? ` - ${w.caloriesBurned} kcal` : ''}</p>
      </section>
      <Alert msg={msg} />
      {w.exercises.length === 0 ? <section className="card"><p className="muted">No exercises were added.</p></section> : w.exercises.map((e, i) => (
        <section className="card" key={i}>
          <h2>{e.name}</h2>
          <ol className="plain-list">
            {e.sets.map((s, j) => (
              <li key={j} className="summary-row">
                <span className="chip chip-purple">Set {j + 1}</span>
                <span>{s.reps != null ? `${s.reps} reps` : ''}{s.reps != null && s.weight != null ? ' x ' : ''}{s.weight != null ? `${toDisplayWeight(s.weight, units)} ${weightUnit(units)}` : ''}</span>
              </li>
            ))}
          </ol>
        </section>
      ))}
      {w.notes && <section className="card"><h2>Notes</h2><p>{w.notes}</p></section>}
      <div className="row">
        <Link to={`/workouts/${id}/edit`} className="btn btn-primary">Edit</Link>
        <button className="btn btn-danger" onClick={() => setConfirm(true)}>Delete</button>
        <Link to="/workouts" className="btn btn-ghost">Back</Link>
      </div>
      {confirm && (
        <div className="alert alert-error">
          Delete this workout permanently?
          <div className="row" style={{ marginTop: 8 }}>
            <button className="btn btn-danger" onClick={remove}>Yes, delete</button>
            <button className="btn btn-ghost" onClick={() => setConfirm(false)}>Cancel</button>
          </div>
        </div>
      )}
    </>
  );
}
