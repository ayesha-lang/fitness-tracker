import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getHistory } from '../../services/nutritionService.js';
import { getError } from '../../services/api.js';
import { shortDate } from '../../utils/format.js';
import { BarChart } from '../../components/charts/Charts.jsx';
import Empty from '../../components/Empty.jsx';
import Alert from '../../components/Alert.jsx';

export default function NutritionHistory() {
  const [days, setDays] = useState(7);
  const [rows, setRows] = useState(null);
  const [msg, setMsg] = useState(null);

  useEffect(() => {
    setRows(null);
    getHistory(days).then(setRows).catch((e) => { setMsg({ type: 'error', text: getError(e).message }); setRows([]); });
  }, [days]);

  return (
    <>
      <section className="card">
        <h1>Nutrition history</h1>
        <div className="pills">
          {[7, 14, 30].map((d) => <button key={d} className={`pill ${days === d ? 'on' : ''}`} onClick={() => setDays(d)} aria-pressed={days === d}>{d} days</button>)}
        </div>
      </section>
      <Alert msg={msg} />
      {rows === null ? <p className="muted center-text">Loading...</p> : rows.length === 0 ? (
        <Empty text="No meals logged in this period."><Link to="/nutrition/add" className="btn btn-primary">Add food</Link></Empty>
      ) : (
        <>
          <section className="card">
            <h2>Calories per day</h2>
            <BarChart points={rows.map((r) => ({ label: shortDate(r.date), value: r.calories }))} unit=" kcal" ariaLabel="Calories per day" />
          </section>
          <section className="card">
            <div className="table-scroll">
              <table className="table">
                <thead><tr><th>Date</th><th>kcal</th><th>Protein</th><th>Carbs</th><th>Fat</th></tr></thead>
                <tbody>{[...rows].reverse().map((r) => <tr key={r.date}><td>{shortDate(r.date)}</td><td>{r.calories}</td><td>{r.protein} g</td><td>{r.carbs} g</td><td>{r.fat} g</td></tr>)}</tbody>
              </table>
            </div>
          </section>
        </>
      )}
    </>
  );
}
