import { useEffect, useState } from 'react';
import { downloadCsv, getAnalytics, getReport } from '../../services/progressService.js';
import { getError } from '../../services/api.js';
import { useAuth } from '../../context/AuthContext.jsx';
import { shiftDay, shortDate, today, toDisplayWeight, weightUnit } from '../../utils/format.js';
import { BarChart } from '../../components/charts/Charts.jsx';
import Banner from '../../components/Banner.jsx';
import Field from '../../components/Field.jsx';
import Alert from '../../components/Alert.jsx';
import banner from '../../assets/img/progress.svg';

export default function Reports() {
  const { user } = useAuth();
  const units = user.preferences?.units;
  const [from, setFrom] = useState(shiftDay(today(), -29));
  const [to, setTo] = useState(today());
  const [r, setR] = useState(null);
  const [cal, setCal] = useState([]);
  const [msg, setMsg] = useState(null);

  const bad = from > to;

  useEffect(() => {
    if (bad) return;
    setMsg(null);
    getReport(from, to).then(setR).catch((e) => setMsg({ type: 'error', text: getError(e).message }));
  }, [from, to, bad]);

  useEffect(() => { getAnalytics(14).then((a) => setCal(a.caloriesPerDay)).catch(() => {}); }, []);

  const dl = async (type) => {
    try { await downloadCsv(type, from, to); } catch (e) { setMsg({ type: 'error', text: getError(e).message }); }
  };

  return (
    <>
      <Banner image={banner} title="Reports" subtitle="Summary and downloads" />
      <section className="card">
        <div className="row">
          <div className="grow"><Field label="From" id="from" type="date" max={to} value={from} onChange={(e) => setFrom(e.target.value)} /></div>
          <div className="grow"><Field label="To" id="to" type="date" max={today()} value={to} onChange={(e) => setTo(e.target.value)} /></div>
        </div>
        {bad && <div className="alert alert-error" role="alert">"From" must be before "To".</div>}
        <Alert msg={msg} />
      </section>

      {r && !bad && (
        <>
          <section className="card">
            <h2>Summary</h2>
            <div className="stats">
              <div className="stat"><strong>{r.workouts.count}</strong><span className="muted">Workouts</span></div>
              <div className="stat"><strong>{r.workouts.minutes}</strong><span className="muted">Minutes</span></div>
              <div className="stat"><strong>{r.workouts.caloriesBurned}</strong><span className="muted">kcal burned</span></div>
              <div className="stat"><strong>{r.nutrition.avgDailyCalories}</strong><span className="muted">Avg kcal / day</span></div>
              <div className="stat"><strong>{r.nutrition.loggedDays}</strong><span className="muted">Days logged</span></div>
              <div className="stat"><strong>{r.goalsCompleted}</strong><span className="muted">Goals done</span></div>
            </div>
            <p className="muted">
              {r.weight
                ? `Weight: ${toDisplayWeight(r.weight.startKg, units)} to ${toDisplayWeight(r.weight.endKg, units)} ${weightUnit(units)} (${r.weight.changeKg > 0 ? '+' : ''}${toDisplayWeight(Math.abs(r.weight.changeKg), units) * (r.weight.changeKg < 0 ? -1 : 1)} ${weightUnit(units)})`
                : 'No weight entries in this period.'}
            </p>
          </section>
          <section className="card">
            <h2>Calories, last 14 days</h2>
            <BarChart points={cal.map((c) => ({ label: shortDate(c.date), value: c.calories }))} unit=" kcal" ariaLabel="Calories last 14 days" />
          </section>
        </>
      )}

      <section className="card">
        <h2>Download (CSV)</h2>
        <p className="muted">Opens in Excel or Google Sheets. Uses the dates above.</p>
        <div className="row">
          <button className="btn btn-ghost" disabled={bad} onClick={() => dl('workouts')}>Workouts</button>
          <button className="btn btn-ghost" disabled={bad} onClick={() => dl('nutrition')}>Nutrition</button>
          <button className="btn btn-ghost" disabled={bad} onClick={() => dl('progress')}>Progress</button>
        </div>
      </section>
    </>
  );
}
