// Naya workout aur edit (route: /workouts/new aur /workouts/:id/edit)
import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { createWorkout, getWorkout, listExercises, updateWorkout } from '../../services/workoutService.js';
import { getError } from '../../services/api.js';
import { useAuth } from '../../context/AuthContext.jsx';
import { dayStr, fromDisplayWeight, today, toDisplayWeight, weightUnit } from '../../utils/format.js';
import Field from '../../components/Field.jsx';
import Alert from '../../components/Alert.jsx';

const blankSet = () => ({ reps: '', weight: '' });
const blankEx = () => ({ name: '', exerciseId: '', sets: [blankSet()] });

export default function WorkoutForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const units = user.preferences?.units;
  const [form, setForm] = useState({ title: '', type: 'strength', date: today(), durationMin: '', caloriesBurned: '', notes: '' });
  const [exs, setExs] = useState([blankEx()]);
  const [library, setLibrary] = useState([]);
  const [errors, setErrors] = useState({});
  const [msg, setMsg] = useState(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => { listExercises().then(setLibrary).catch(() => {}); }, []);

  useEffect(() => {
    if (!id) return;
    getWorkout(id).then((w) => {
      setForm({ title: w.title, type: w.type, date: dayStr(w.date), durationMin: w.durationMin ?? '', caloriesBurned: w.caloriesBurned ?? '', notes: w.notes || '' });
      setExs(w.exercises.length
        ? w.exercises.map((e) => ({
            name: e.name, exerciseId: e.exerciseId || '',
            sets: e.sets.length ? e.sets.map((s) => ({ reps: s.reps ?? '', weight: s.weight != null ? toDisplayWeight(s.weight, units) : '' })) : [blankSet()],
          }))
        : [blankEx()]);
    }).catch((e) => setMsg({ type: 'error', text: getError(e).message }));
  }, [id, units]);

  const set = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const setEx = (i, patch) => setExs(exs.map((x, k) => (k === i ? { ...x, ...patch } : x)));
  const setSet = (i, j, patch) => setEx(i, { sets: exs[i].sets.map((s, k) => (k === j ? { ...s, ...patch } : s)) });

  const pickExercise = (i, name) => {
    const found = library.find((l) => l.name === name);
    setEx(i, { name, exerciseId: found ? found._id : '' });
  };

  const submit = async (e) => {
    e.preventDefault();
    setMsg(null);
    const errs = {};
    if (!form.title.trim()) errs.title = 'Title is required.';
    if (!form.date) errs.date = 'Choose a date.';
    setErrors(errs);
    if (Object.keys(errs).length) return;

    const body = {
      ...form,
      exercises: exs.filter((x) => x.name.trim()).map((x) => ({
        name: x.name.trim(),
        exerciseId: x.exerciseId || undefined,
        sets: x.sets.filter((s) => s.reps !== '' || s.weight !== '').map((s) => ({
          reps: s.reps === '' ? undefined : Number(s.reps),
          weight: fromDisplayWeight(s.weight, units),   // server ko hamesha kg
        })),
      })),
    };
    setBusy(true);
    try {
      const w = id ? await updateWorkout(id, body) : await createWorkout(body);
      navigate(`/workouts/${w._id}`, { replace: true });
    } catch (err) {
      const g = getError(err);
      setMsg({ type: 'error', text: g.message });
      setErrors(g.fields);
    } finally { setBusy(false); }
  };

  return (
    <section className="card">
      <h1>{id ? 'Edit workout' : 'New workout'}</h1>
      <Alert msg={msg} />
      <form onSubmit={submit} noValidate>
        <Field label="Title" id="title" value={form.title} onChange={set} error={errors.title} placeholder="Leg day" />
        <div className="row">
          <div className="grow"><Field label="Type" id="type"><select id="type" name="type" value={form.type} onChange={set}>
            {['strength', 'cardio', 'flexibility', 'other'].map((t) => <option key={t}>{t}</option>)}
          </select></Field></div>
          <div className="grow"><Field label="Date" id="date" type="date" value={form.date} onChange={set} error={errors.date} /></div>
        </div>
        <div className="row">
          <div className="grow"><Field label="Duration (min)" id="durationMin" type="number" inputMode="numeric" min="0" value={form.durationMin} onChange={set} error={errors.durationMin} /></div>
          <div className="grow"><Field label="Calories burned" id="caloriesBurned" type="number" inputMode="numeric" min="0" value={form.caloriesBurned} onChange={set} error={errors.caloriesBurned} /></div>
        </div>

        <h2>Exercises</h2>
        <datalist id="exlist">{library.map((l) => <option key={l._id} value={l.name} />)}</datalist>
        {exs.map((x, i) => (
          <fieldset key={i}>
            <legend>Exercise {i + 1}</legend>
            <Field label="Name" id={`ex-${i}`} list="exlist" value={x.name} onChange={(e) => pickExercise(i, e.target.value)} placeholder="Search or type a name" />
            {x.sets.map((s, j) => (
              <div className="row set-row" key={j}>
                <div className="grow"><label htmlFor={`r-${i}-${j}`} className="visually-hidden">Reps</label>
                  <input id={`r-${i}-${j}`} type="number" inputMode="numeric" min="0" placeholder={`Set ${j + 1} reps`} value={s.reps} onChange={(e) => setSet(i, j, { reps: e.target.value })} /></div>
                <div className="grow"><label htmlFor={`w-${i}-${j}`} className="visually-hidden">Weight</label>
                  <input id={`w-${i}-${j}`} type="number" inputMode="decimal" min="0" step="0.5" placeholder={`Weight (${weightUnit(units)})`} value={s.weight} onChange={(e) => setSet(i, j, { weight: e.target.value })} /></div>
                {x.sets.length > 1 && <button type="button" className="btn btn-ghost" aria-label="Remove set" onClick={() => setEx(i, { sets: x.sets.filter((_, k) => k !== j) })}>✕</button>}
              </div>
            ))}
            <div className="row">
              <button type="button" className="btn btn-ghost" onClick={() => setEx(i, { sets: [...x.sets, blankSet()] })}>+ Set</button>
              {exs.length > 1 && <button type="button" className="btn btn-ghost" onClick={() => setExs(exs.filter((_, k) => k !== i))}>Remove exercise</button>}
            </div>
          </fieldset>
        ))}
        <button type="button" className="btn btn-ghost" onClick={() => setExs([...exs, blankEx()])}>+ Add exercise</button>

        <Field label="Notes" id="notes" error={errors.notes}><textarea id="notes" name="notes" rows="3" value={form.notes} onChange={set} /></Field>
        <div className="row">
          <button className="btn btn-primary" disabled={busy}>{busy ? 'Saving...' : 'Save workout'}</button>
          <Link to={id ? `/workouts/${id}` : '/workouts'} className="btn btn-ghost">Cancel</Link>
        </div>
      </form>
    </section>
  );
}
