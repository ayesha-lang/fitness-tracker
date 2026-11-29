import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { createProgress } from '../../services/progressService.js';
import { getError } from '../../services/api.js';
import { useAuth } from '../../context/AuthContext.jsx';
import { fromDisplayLength, fromDisplayWeight, heightUnit, today, weightUnit } from '../../utils/format.js';
import Field from '../../components/Field.jsx';
import Alert from '../../components/Alert.jsx';

export default function ProgressForm() {
  const { user } = useAuth();
  const units = user.preferences?.units;
  const navigate = useNavigate();
  const [f, setF] = useState({ date: today(), weight: '', height: '', bodyFatPct: '', chest: '', waist: '', hips: '', notes: '' });
  const [errors, setErrors] = useState({});
  const [msg, setMsg] = useState(null);
  const [busy, setBusy] = useState(false);

  const set = (e) => setF({ ...f, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setMsg(null);
    // Server ko hamesha kg aur cm bhejte hain
    const body = {
      date: f.date,
      weightKg: fromDisplayWeight(f.weight, units),
      heightCm: fromDisplayLength(f.height, units),
      bodyFatPct: f.bodyFatPct === '' ? undefined : Number(f.bodyFatPct),
      chestCm: fromDisplayLength(f.chest, units),
      waistCm: fromDisplayLength(f.waist, units),
      hipsCm: fromDisplayLength(f.hips, units),
      notes: f.notes,
    };
    const hasOne = ['weightKg', 'heightCm', 'bodyFatPct', 'chestCm', 'waistCm', 'hipsCm'].some((k) => body[k] !== undefined);
    if (!hasOne) return setErrors({ weight: 'Enter at least one measurement.' });
    setErrors({});
    setBusy(true);
    try { await createProgress(body); navigate('/progress', { replace: true }); }
    catch (err) {
      const g = getError(err);
      setMsg({ type: 'error', text: g.message });
      setErrors({ weight: g.fields.weightKg || g.fields.weight, height: g.fields.heightCm, bodyFatPct: g.fields.bodyFatPct, chest: g.fields.chestCm, waist: g.fields.waistCm, hips: g.fields.hipsCm, notes: g.fields.notes, date: g.fields.date });
    } finally { setBusy(false); }
  };

  const wu = weightUnit(units);
  const lu = heightUnit(units);

  return (
    <section className="card">
      <h1>Add measurement</h1>
      <p className="muted">Fill in whatever you measured today. Units: {units === 'imperial' ? 'imperial' : 'metric'} (change in Settings).</p>
      <Alert msg={msg} />
      <form onSubmit={submit} noValidate>
        <Field label="Date" id="date" type="date" max={today()} value={f.date} onChange={set} error={errors.date} />
        <div className="row">
          <div className="grow"><Field label={`Weight (${wu})`} id="weight" type="number" inputMode="decimal" step="0.1" min="0" value={f.weight} onChange={set} error={errors.weight} /></div>
          <div className="grow"><Field label={`Height (${lu})`} id="height" type="number" inputMode="decimal" step="0.1" min="0" value={f.height} onChange={set} error={errors.height} /></div>
        </div>
        <Field label="Body fat (%)" id="bodyFatPct" type="number" inputMode="decimal" step="0.1" min="0" value={f.bodyFatPct} onChange={set} error={errors.bodyFatPct} />
        <div className="row">
          <div className="grow"><Field label={`Chest (${lu})`} id="chest" type="number" inputMode="decimal" step="0.1" min="0" value={f.chest} onChange={set} error={errors.chest} /></div>
          <div className="grow"><Field label={`Waist (${lu})`} id="waist" type="number" inputMode="decimal" step="0.1" min="0" value={f.waist} onChange={set} error={errors.waist} /></div>
          <div className="grow"><Field label={`Hips (${lu})`} id="hips" type="number" inputMode="decimal" step="0.1" min="0" value={f.hips} onChange={set} error={errors.hips} /></div>
        </div>
        <Field label="Notes" id="notes" error={errors.notes}><textarea id="notes" name="notes" rows="2" value={f.notes} onChange={set} /></Field>
        <div className="row">
          <button className="btn btn-primary" disabled={busy}>{busy ? 'Saving...' : 'Save measurement'}</button>
          <Link to="/progress" className="btn btn-ghost">Cancel</Link>
        </div>
      </form>
    </section>
  );
}
