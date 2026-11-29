import { useEffect, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { addFood, searchFoods } from '../../services/nutritionService.js';
import { getError } from '../../services/api.js';
import { today } from '../../utils/format.js';
import Field from '../../components/Field.jsx';
import Alert from '../../components/Alert.jsx';

export default function FoodForm() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const [mode, setMode] = useState('catalogue');
  const [meal, setMeal] = useState('breakfast');
  const [date, setDate] = useState(/^\d{4}-\d{2}-\d{2}$/.test(params.get('date') || '') ? params.get('date') : today());
  const [q, setQ] = useState('');
  const [foods, setFoods] = useState([]);
  const [food, setFood] = useState(null);
  const [qty, setQty] = useState('1');
  const [manual, setManual] = useState({ name: '', calories: '', protein: '', carbs: '', fat: '' });
  const [errors, setErrors] = useState({});
  const [msg, setMsg] = useState(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (mode !== 'catalogue') return;
    const t = setTimeout(() => searchFoods(q).then(setFoods).catch(() => setFoods([])), 250);
    return () => clearTimeout(t);
  }, [q, mode]);

  const submit = async (e) => {
    e.preventDefault();
    setMsg(null); setErrors({});
    const errs = {};
    if (mode === 'catalogue') {
      if (!food) errs.food = 'Pick a food from the list.';
      if (!(Number(qty) > 0)) errs.quantity = 'Enter a quantity above 0.';
    } else {
      if (!manual.name.trim()) errs.name = 'Food name is required.';
      if (manual.calories === '' || Number(manual.calories) < 0) errs.calories = 'Enter calories.';
    }
    if (Object.keys(errs).length) return setErrors(errs);

    const body = mode === 'catalogue' ? { meal, date, foodId: food._id, quantity: Number(qty) } : { meal, date, ...manual };
    setBusy(true);
    try { await addFood(body); navigate('/nutrition', { replace: true }); }
    catch (err) { const g = getError(err); setMsg({ type: 'error', text: g.message }); setErrors(g.fields); }
    finally { setBusy(false); }
  };

  const m = (e) => setManual({ ...manual, [e.target.name]: e.target.value });

  return (
    <section className="card">
      <h1>Add food</h1>
      <Alert msg={msg} />
      <div className="pills">
        <button type="button" className={`pill ${mode === 'catalogue' ? 'on' : ''}`} onClick={() => setMode('catalogue')}>From list</button>
        <button type="button" className={`pill ${mode === 'manual' ? 'on' : ''}`} onClick={() => setMode('manual')}>Enter manually</button>
      </div>
      <form onSubmit={submit} noValidate>
        <div className="row">
          <div className="grow"><Field label="Meal" id="meal"><select id="meal" value={meal} onChange={(e) => setMeal(e.target.value)}>
            {['breakfast', 'lunch', 'dinner', 'snack'].map((x) => <option key={x}>{x}</option>)}</select></Field></div>
          <div className="grow"><Field label="Date" id="date" type="date" max={today()} value={date} onChange={(e) => setDate(e.target.value)} /></div>
        </div>

        {mode === 'catalogue' ? (
          <>
            <Field label="Search food" id="q" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="egg, roti, rice..." error={errors.food} />
            {foods.length === 0 ? <p className="muted">No foods found. Run <code>npm run seed</code> in the backend, or enter manually.</p> : (
              <ul className="plain-list food-list">
                {foods.map((f) => (
                  <li key={f._id}>
                    <button type="button" className={`summary-row link-row as-button ${food?._id === f._id ? 'picked' : ''}`} onClick={() => setFood(f)} aria-pressed={food?._id === f._id}>
                      <div className="body"><strong>{f.name}</strong><p className="muted">{f.servingSize} - {f.calories} kcal</p></div>
                      {food?._id === f._id && <span className="chip chip-green">Selected</span>}
                    </button>
                  </li>
                ))}
              </ul>
            )}
            <Field label="Quantity (servings)" id="quantity" type="number" inputMode="decimal" step="0.5" min="0.5" value={qty} onChange={(e) => setQty(e.target.value)} error={errors.quantity} />
          </>
        ) : (
          <>
            <Field label="Food name" id="name" value={manual.name} onChange={m} error={errors.name} />
            <Field label="Calories (kcal)" id="calories" type="number" inputMode="numeric" min="0" value={manual.calories} onChange={m} error={errors.calories} />
            <div className="row">
              <div className="grow"><Field label="Protein (g)" id="protein" type="number" inputMode="decimal" min="0" value={manual.protein} onChange={m} error={errors.protein} /></div>
              <div className="grow"><Field label="Carbs (g)" id="carbs" type="number" inputMode="decimal" min="0" value={manual.carbs} onChange={m} error={errors.carbs} /></div>
              <div className="grow"><Field label="Fat (g)" id="fat" type="number" inputMode="decimal" min="0" value={manual.fat} onChange={m} error={errors.fat} /></div>
            </div>
          </>
        )}
        <div className="row">
          <button className="btn btn-primary" disabled={busy}>{busy ? 'Saving...' : 'Add food'}</button>
          <Link to="/nutrition" className="btn btn-ghost">Cancel</Link>
        </div>
      </form>
    </section>
  );
}
