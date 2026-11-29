import { useEffect, useState } from 'react';
import api, { getError } from '../../services/api.js';
import Field from '../../components/Field.jsx';
import Banner from '../../components/Banner.jsx';
import banner from '../../assets/img/goals.svg';

export default function Support() {
  const [form, setForm] = useState({ type: 'feedback', subject: '', message: '' });
  const [errors, setErrors] = useState({});
  const [msg, setMsg] = useState(null);
  const [history, setHistory] = useState([]);

  const load = () => api.get('/feedback').then((r) => setHistory(r.data.data)).catch(() => {});
  useEffect(() => { load(); }, []);

  const submit = async (e) => {
    e.preventDefault();
    setMsg(null); setErrors({});
    try {
      await api.post('/feedback', form);
      setForm({ type: 'feedback', subject: '', message: '' });
      setMsg({ type: 'success', text: 'Sent. Thank you for your feedback.' });
      load();
    } catch (err) { const g = getError(err); setMsg({ type: 'error', text: g.message }); setErrors(g.fields); }
  };

  return (
    <>
      <Banner image={banner} title="Support" subtitle="Feedback, issues and questions" />
      <section className="card">
        {msg && <div className={`alert alert-${msg.type}`} role="status">{msg.text}</div>}
        <form onSubmit={submit} noValidate>
          <Field label="Topic" id="type">
            <select id="type" value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>
              <option value="feedback">Feedback</option><option value="issue">Report an issue</option><option value="support">Ask for help</option>
            </select>
          </Field>
          <Field label="Subject" id="subject" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} error={errors.subject} />
          <Field label="Message" id="message" error={errors.message}>
            <textarea id="message" rows="5" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
          </Field>
          <button className="btn btn-primary">Send message</button>
        </form>
      </section>
      {history.length > 0 && (
        <section className="card">
          <h2>Your previous messages</h2>
          <ul className="plain-list">{history.map((h) => <li key={h._id}><strong>{h.subject}</strong> <span className="muted">{new Date(h.createdAt).toLocaleDateString()}</span></li>)}</ul>
        </section>
      )}
    </>
  );
}