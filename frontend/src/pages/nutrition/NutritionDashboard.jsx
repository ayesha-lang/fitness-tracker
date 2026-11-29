import { useEffect, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { deleteFood, getDay } from '../../services/nutritionService.js';
import { getError } from '../../services/api.js';
import { niceDate, shiftDay, today } from '../../utils/format.js';
import Banner from '../../components/Banner.jsx';
import ProgressBar from '../../components/ProgressBar.jsx';
import Alert from '../../components/Alert.jsx';
import TypeIcon from '../../components/TypeIcon.jsx';
import banner from '../../assets/img/nutrition.svg';

const MEALS = ['breakfast', 'lunch', 'dinner', 'snack'];

export default function NutritionDashboard() {
  const [date, setDate] = useState(today());
  const [data, setData] = useState(null);
  const [msg, setMsg] = useState(null);

  const load = useCallback(() => {
    getDay(date).then(setData).catch((e) => setMsg({ type: 'error', text: getError(e).message }));
  }, [date]);
  useEffect(() => { setData(null); load(); }, [load]);

  const remove = async (id) => {
    try { await deleteFood(id); load(); } catch (e) { setMsg({ type: 'error', text: getError(e).message }); }
  };

  const t = data?.totals;
  const over = t && t.calories > data.calorieTarget;

  return (
    <>
      <Banner image={banner} title="Nutrition" subtitle="Track meals, calories and macros">
        <Link to={`/nutrition/add?date=${date}`} className="btn btn-primary">+ Add food</Link>
      </Banner>

      <div className="daynav">
        <button className="btn btn-ghost" onClick={() => setDate(shiftDay(date, -1))} aria-label="Previous day">‹</button>
        <div className="center-text"><strong>{date === today() ? 'Today' : niceDate(date + 'T12:00:00Z')}</strong></div>
        <button className="btn btn-ghost" onClick={() => setDate(shiftDay(date, 1))} disabled={date >= today()} aria-label="Next day">›</button>
      </div>
      <Alert msg={msg} />

      {!data ? <p className="muted center-text">Loading...</p> : (
        <>
          <section className="card card-hero">
            <p className="muted">Calories</p>
            <h1>{t.calories} <small>/ {data.calorieTarget} kcal</small></h1>
            <ProgressBar value={t.calories} max={data.calorieTarget} label="Calories used" color={over ? 'var(--warning)' : 'var(--success)'} />
            <div className="macros">
              <span className="chip chip-blue">Protein {t.protein} g</span>
              <span className="chip chip-orange">Carbs {t.carbs} g</span>
              <span className="chip chip-purple">Fat {t.fat} g</span>
            </div>
          </section>

          {MEALS.map((meal) => {
            const rows = data.logs.filter((l) => l.meal === meal);
            const cals = rows.reduce((a, l) => a + l.calories, 0);
            return (
              <section className="card" key={meal}>
                <div className="row between">
                  <div className="row" style={{ alignItems: 'center', flexWrap: 'nowrap' }}><TypeIcon name={meal} size={36} /><h2 style={{ margin: 0 }}>{meal[0].toUpperCase() + meal.slice(1)}</h2></div>
                  <span className="muted">{Math.round(cals)} kcal</span>
                </div>
                {rows.length === 0 ? <p className="muted">Nothing logged.</p> : (
                  <ul className="plain-list">
                    {rows.map((l) => (
                      <li key={l._id} className="summary-row">
                        <div className="body"><strong>{l.name}</strong><p className="muted">{l.quantity !== 1 ? `x${l.quantity} - ` : ''}{l.calories} kcal - P {l.protein} / C {l.carbs} / F {l.fat}</p></div>
                        <button className="btn btn-ghost" onClick={() => remove(l._id)} aria-label={`Delete ${l.name}`}>✕</button>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            );
          })}
          <Link to="/nutrition/history" className="btn btn-ghost">View history</Link>
        </>
      )}
    </>
  );
}