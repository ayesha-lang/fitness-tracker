import { useEffect, useState, useCallback } from 'react';
import { createGoal, deleteGoal, listGoals, updateGoal } from '../../services/progressService.js';
import { getError } from '../../services/api.js';
import { useAuth } from '../../context/AuthContext.jsx';
import { fromDisplayWeight, niceDate, toDisplayWeight, weightUnit } from '../../utils/format.js';
import Banner from '../../components/Banner.jsx';
import Field from '../../components/Field.jsx';
import Empty from '../../components/Empty.jsx';
import Alert from '../../components/Alert.jsx';
import ProgressBar from '../../components/ProgressBar.jsx';
import banner from '../../assets/img/goals.svg';

const TYPE_HELP = {
  weight: 'Target body weight. Progress follows your latest weight entry.',
  workouts: 'Workouts per week. Progress counts your last 7 days.',
  calories: 'Daily calorie target. Used on the Nutrition page.',
  custom: 'Anything else. Update the current value yourself.',
};

export default function Goals() {
  const { user } = useAuth();
  const units = user.preferences?.units;
  const [goals, setGoals] = useState(null);
  const [form, setForm] = useState({ type: 'weight', title: '', target: '', deadline: '' });
  const [errors, setErrors] = useState({});
  const [msg, setMsg] = useState(null);
  const [busy, setBusy] = useState(false);

  const load = useCallback(() => {
    listGoals().then(setGoals).catch((e) => { setMsg({ type: 'error', text: getError(e).message }); setGoals([]); });
  }, []);
  useEffect(() => { load(); }, [load]);

  const set = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setMsg(null);
    const errs = {};
    if (!form.title.trim()) errs.title = 'Give your goal a title.';
    if (!(Number(form.target) > 0)) errs.targetValue = 'Enter a target above 0.';
    setErrors(errs);
    if (Object.keys(errs).length) return;
    const targetValue = form.type === 'weight' ? fromDisplayWeight(form.target, units) : Number(form.target);
    setBusy(true);
    try {
      await createGoal({ type: form.type, title: form.title, targetValue, deadline: form.deadline || undefined });
      setForm({ type: 'weight', title: '', target: '', deadline: '' });
      setMsg({ type: 'success', text: 'Goal created.' });
      load();
    } catch (err) { const g = getError(err); setMsg({ type: 'error', text: g.message }); setErrors(g.fields); }
    finally { setBusy(false); }
  };

  const act = async (fn) => {
    try { await fn(); load(); } catch (e) { setMsg({ type: 'error', text: getError(e).message }); }
  };

  const show = (g, v) => (g.type === 'weight' ? `${toDisplayWeight(v, units)} ${weightUnit(units)}` : `${Math.round(v * 10) / 10} ${g.unit || ''}`);

  return (
    <>
      <Banner image={banner} title="Goals" subtitle="Set a target and watch it fill up" />
      <Alert msg={msg} />
      <section className="card">
        <h2>New goal</h2>
        <form onSubmit={submit} noValidate>
          <Field label="Type" id="type"><select id="type" name="type" value={form.type} onChange={set}>
            <option value="weight">Weight</option><option value="workouts">Workouts per week</option><option value="calories">Daily calories</option><option value="custom">Custom</option>
          </select></Field>
          <small className="muted">{TYPE_HELP[form.type]}</small>
          <Field label="Title" id="title" value={form.title} onChange={set} error={errors.title} placeholder="Reach my target weight" />
          <div className="row">
            <div className="grow"><Field label={form.type === 'weight' ? `Target (${weightUnit(units)})` : 'Target'} id="target" type="number" inputMode="decimal" step="0.1" min="0" value={form.target} onChange={set} error={errors.targetValue} /></div>
            <div className="grow"><Field label="Deadline (optional)" id="deadline" type="date" value={form.deadline} onChange={set} error={errors.deadline} /></div>
          </div>
          <button className="btn btn-primary" disabled={busy}>{busy ? 'Saving...' : 'Add goal'}</button>
        </form>
      </section>

      {goals === null ? <p className="muted center-text">Loading...</p> : goals.length === 0 ? <Empty text="No goals yet." /> : goals.map((g) => (
        <section className="card" key={g._id}>
          <div className="row between">
            <h2>{g.title}</h2>
            <span className={`chip ${g.status === 'completed' ? 'chip-green' : g.status === 'abandoned' ? 'chip-orange' : 'chip-purple'}`}>{g.status}</span>
          </div>
          <ProgressBar value={g.progressPct} label={`${g.title} progress`} color={g.status === 'completed' ? 'var(--success)' : undefined} />
          <p className="muted">{show(g, g.currentValue || 0)} of {show(g, g.targetValue)} ({g.progressPct}%){g.deadline ? ` - by ${niceDate(g.deadline)}` : ''}</p>
          {g.type === 'custom' && g.status === 'active' && (
            <CustomUpdate onSave={(v) => act(() => updateGoal(g._id, { ...g, currentValue: v }))} />
          )}
          <div className="row">
            {g.status === 'active' && <button className="btn btn-ghost" onClick={() => act(() => updateGoal(g._id, { ...g, status: 'completed' }))}>Mark done</button>}
            {g.status !== 'active' && <button className="btn btn-ghost" onClick={() => act(() => updateGoal(g._id, { ...g, status: 'active' }))}>Reopen</button>}
            <button className="btn btn-danger" onClick={() => act(() => deleteGoal(g._id))}>Delete</button>
          </div>
        </section>
      ))}
    </>
  );
}

function CustomUpdate({ onSave }) {
  const [v, setV] = useState('');
  return (
    <div className="row">
      <label htmlFor="cur" className="visually-hidden">Current value</label>
      <input id="cur" className="grow" type="number" inputMode="decimal" placeholder="Current value" value={v} onChange={(e) => setV(e.target.value)} />
      <button className="btn btn-ghost" disabled={v === ''} onClick={() => onSave(Number(v))}>Update</button>
    </div>
  );
}
