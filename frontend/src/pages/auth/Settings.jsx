import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api, { getError } from '../../services/api.js';
import { useAuth } from '../../context/AuthContext.jsx';
import Field from '../../components/Field.jsx';
import Banner from '../../components/Banner.jsx';
import banner from '../../assets/img/progress.svg';

export default function Settings() {
  const { user, setUser, setTheme } = useAuth();
  const navigate = useNavigate();
  const [prefs, setPrefs] = useState(user.preferences);
  const [msg, setMsg] = useState(null);
  const [delPw, setDelPw] = useState('');
  const [delOpen, setDelOpen] = useState(false);

  const save = async (e) => {
    e.preventDefault();
    try {
      const r = await api.put('/users/profile', { units: prefs.units, theme: prefs.theme, notificationsEnabled: String(prefs.notificationsEnabled) });
      setUser(r.data.data); // theme foran lag jata hai
      setMsg({ type: 'success', text: 'Settings saved.' });
    } catch (err) { setMsg({ type: 'error', text: getError(err).message }); }
  };

  const exportData = async () => {
    try {
      const r = await api.get('/users/export', { responseType: 'blob' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(r.data); a.download = 'my-data.json'; a.click();
      URL.revokeObjectURL(a.href);
    } catch (err) { setMsg({ type: 'error', text: getError(err).message }); }
  };

  const deleteAccount = async (e) => {
    e.preventDefault();
    try {
      await api.delete('/users/account', { data: { password: delPw } });
      setUser(null); navigate('/register');
    } catch (err) { setMsg({ type: 'error', text: getError(err).message }); }
  };

  return (
    <>
      <Banner image={banner} title="Settings" subtitle="Units, theme and your data" />
      <section className="card">
        {msg && <div className={`alert alert-${msg.type}`} role="status">{msg.text}</div>}
        <form onSubmit={save}>
          <fieldset>
            <legend>Units</legend>
            {['metric', 'imperial'].map((u) => (
              <label key={u} className="check"><input type="radio" name="units" checked={prefs.units === u} onChange={() => setPrefs({ ...prefs, units: u })} /><span>{u === 'metric' ? 'Metric (kg, cm)' : 'Imperial (lb, in)'}</span></label>
            ))}
          </fieldset>
          <fieldset>
            <legend>Theme</legend>
            {['dark', 'light'].map((t) => (
              <label key={t} className="check"><input type="radio" name="theme" checked={prefs.theme === t} onChange={() => { setPrefs({ ...prefs, theme: t }); setTheme(t); }} /><span>{t === 'dark' ? 'Dark' : 'Light'}</span></label>
            ))}
          </fieldset>
          <label className="check"><input type="checkbox" checked={prefs.notificationsEnabled} onChange={(e) => setPrefs({ ...prefs, notificationsEnabled: e.target.checked })} /><span>Send me reminders and notifications</span></label>
          <button className="btn btn-primary">Save settings</button>
        </form>
      </section>

      <section className="card">
        <h2>Your data</h2>
        <p className="muted">See how we use your data in the <Link to="/privacy">privacy notice</Link>.</p>
        <div className="row">
          <button className="btn btn-ghost" onClick={exportData}>Download my data</button>
          <button className="btn btn-danger" onClick={() => setDelOpen(!delOpen)}>Delete my account</button>
        </div>
        {delOpen && (
          <form onSubmit={deleteAccount}>
            <div className="alert alert-error">This permanently deletes your account and cannot be undone.</div>
            <Field label="Enter your password to confirm" id="delPw" type="password" autoComplete="current-password" value={delPw} onChange={(e) => setDelPw(e.target.value)} />
            <button className="btn btn-danger" disabled={!delPw}>Delete permanently</button>
          </form>
        )}
      </section>
    </>
  );
}