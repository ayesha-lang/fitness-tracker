import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';
import { getError } from '../../services/api.js';
import Field from '../../components/Field.jsx';
import authImg from '../../assets/img/auth.svg';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const from = useLocation().state?.from || '/dashboard';
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [fields, setFields] = useState({});
  const [busy, setBusy] = useState(false);

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    setError(''); setFields({});
    if (!form.email || !form.password) return setError('Enter your email and password.');
    setBusy(true);
    try { await login(form.email, form.password); navigate(from, { replace: true }); }
    catch (err) { const g = getError(err); setError(g.message); setFields(g.fields); }
    finally { setBusy(false); }
  };

  return (
    <section className="card auth-card">
      <img className="auth-img" src={authImg} alt="" />
      <h1>Welcome back</h1>
      <p className="muted">Log in to continue your fitness journey.</p>
      {error && <div className="alert alert-error" role="alert">{error}</div>}
      <form onSubmit={onSubmit} noValidate>
        <Field label="Email" id="email" type="email" autoComplete="email" value={form.email} onChange={onChange} error={fields.email} />
        <Field label="Password" id="password" type="password" autoComplete="current-password" value={form.password} onChange={onChange} error={fields.password} />
        <button className="btn btn-primary" disabled={busy}>{busy ? 'Logging in...' : 'Log in'}</button>
      </form>
      <p className="muted center-text">New here? <Link to="/register">Create an account</Link></p>
    </section>
  );
}
