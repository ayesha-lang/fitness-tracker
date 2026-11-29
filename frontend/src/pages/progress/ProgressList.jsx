import { useEffect, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { deleteProgress, getAnalytics, listProgress } from '../../services/progressService.js';
import { getError } from '../../services/api.js';
import { useAuth } from '../../context/AuthContext.jsx';
import { niceDate, shortDate, toDisplayLength, toDisplayWeight, weightUnit, heightUnit } from '../../utils/format.js';
import { BarChart, LineChart } from '../../components/charts/Charts.jsx';
import Banner from '../../components/Banner.jsx';
import Empty from '../../components/Empty.jsx';
import Alert from '../../components/Alert.jsx';
import banner from '../../assets/img/progress.svg';

export default function ProgressList() {
  const { user } = useAuth();
  const units = user.preferences?.units;
  const [rows, setRows] = useState(null);
  const [stats, setStats] = useState(null);
  const [msg, setMsg] = useState(null);

  const load = useCallback(() => {
    listProgress().then(setRows).catch((e) => { setMsg({ type: 'error', text: getError(e).message }); setRows([]); });
    getAnalytics(30).then(setStats).catch(() => {});
  }, []);
  useEffect(() => { load(); }, [load]);

  const remove = async (id) => {
    try { await deleteProgress(id); load(); } catch (e) { setMsg({ type: 'error', text: getError(e).message }); }
  };

  const weights = stats?.weight || [];

  return (
    <>
      <Banner image={banner} title="Progress" subtitle="Weight and body measurements">
        <div className="row">
          <Link to="/progress/new" className="btn btn-primary">+ Add measurement</Link>
          <Link to="/goals" className="btn btn-ghost">Goals</Link>
          <Link to="/reports" className="btn btn-ghost">Reports</Link>
        </div>
      </Banner>
      <Alert msg={msg} />

      <section className="card">
        <h2>Weight (last 30 days)</h2>
        <LineChart points={weights.map((w) => ({ label: shortDate(w.date), value: toDisplayWeight(w.weightKg, units) }))} unit={' ' + weightUnit(units)} ariaLabel="Weight chart" />
      </section>
      {stats && (
        <section className="card">
          <h2>Workouts (last 30 days)</h2>
          <BarChart points={stats.workoutsPerDay.map((d) => ({ label: shortDate(d.date), value: d.count }))} ariaLabel="Workouts per day" />
        </section>
      )}

      <section className="card">
        <h2>History</h2>
        {rows === null ? <p className="muted">Loading...</p> : rows.length === 0 ? (
          <Empty text="No measurements yet."><Link to="/progress/new" className="btn btn-primary">Add your first</Link></Empty>
        ) : (
          <div className="table-scroll">
            <table className="table">
              <thead><tr><th>Date</th><th>Weight ({weightUnit(units)})</th><th>Body fat</th><th>Waist ({heightUnit(units)})</th><th /></tr></thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r._id}>
                    <td>{niceDate(r.date)}</td>
                    <td>{r.weightKg != null ? toDisplayWeight(r.weightKg, units) : '-'}</td>
                    <td>{r.bodyFatPct != null ? r.bodyFatPct + '%' : '-'}</td>
                    <td>{r.waistCm != null ? toDisplayLength(r.waistCm, units) : '-'}</td>
                    <td><button className="btn btn-ghost" onClick={() => remove(r._id)} aria-label="Delete measurement">✕</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </>
  );
}
