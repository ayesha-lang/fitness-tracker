import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';
import { getError } from '../../services/api.js';
import Field from '../../components/Field.jsx';
import authImg from '../../assets/img/auth.svg';

const empty = { name: '', username: '', email: '', password: '', confirm: '' };

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState(empty);
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState('');
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState({});
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!file) { setPreview(''); return; }
    const url = URL.createObjectURL(file);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onFile = (e) => {
    const f = e.target.files[0];
    if (!f) return setFile(null);
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(f.type)) return setErrors({ ...errors, profileImage: 'Use a JPG, PNG or WEBP image.' });
    if (f.size > 2 * 1024 * 1024) return setErrors({ ...errors, profileImage: 'Image must be 2 MB or smaller.' });
    setErrors({ ...errors, profileImage: '' });
    setFile(f);
  };

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Name is required.';
    if (!/^[a-zA-Z0-9_]{3,30}$/.test(form.username)) e.username = '3-30 characters: letters, numbers, underscore.';
    if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = 'Enter a valid email.';
    if (form.password.length < 8 || !/[A-Za-z]/.test(form.password) || !/\d/.test(form.password)) e.password = 'Min 8 characters with a letter and a number.';
    if (form.confirm !== form.password) e.confirm = 'Passwords do not match.';
    if (!consent) e.consent = 'You need to accept the privacy notice.';
    return e;
  };

  const onSubmit = async (ev) => {
    ev.preventDefault();
    setError('');
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) return;
    const fd = new FormData();
    ['name', 'username', 'email', 'password'].forEach((k) => fd.append(k, form[k]));
    fd.append('consentAccepted', 'true');
    if (file) fd.append('profileImage', file);
    setBusy(true);
    try { await register(fd); navigate('/dashboard', { replace: true }); }
    catch (err) { const g = getError(err); setError(g.message); setErrors(g.fields); }
    finally { setBusy(false); }
  };

  return (
    <section className="card auth-card">
      <img className="auth-img" src={authImg} alt="" />
      <h1>Create your account</h1>
      <p className="muted">Track workouts, meals and progress in one place.</p>
      {error && <div className="alert alert-error" role="alert">{error}</div>}
      <form onSubmit={onSubmit} noValidate>
        <div className="avatar-picker">
          {preview ? <img className="avatar" style={{ width: 72, height: 72 }} src={preview} alt="Profile preview" /> : <div className="avatar avatar-fallback" style={{ width: 72, height: 72 }}>?</div>}
          <div>
            <label htmlFor="profileImage" className="btn btn-ghost">Choose profile picture</label>
            <input id="profileImage" className="visually-hidden" type="file" accept="image/jpeg,image/png,image/webp" onChange={onFile} />
            {errors.profileImage ? <small className="error-text" role="alert">{errors.profileImage}</small> : <small className="muted"> JPG, PNG or WEBP, up to 2 MB</small>}
          </div>
        </div>
        <Field label="Full name" id="name" autoComplete="name" value={form.name} onChange={onChange} error={errors.name} />
        <Field label="Username" id="username" autoComplete="username" autoCapitalize="none" value={form.username} onChange={onChange} error={errors.username} />
        <Field label="Email" id="email" type="email" autoComplete="email" value={form.email} onChange={onChange} error={errors.email} />
        <Field label="Password" id="password" type="password" autoComplete="new-password" value={form.password} onChange={onChange} error={errors.password} hint="At least 8 characters, with a letter and a number" />
        <Field label="Confirm password" id="confirm" type="password" autoComplete="new-password" value={form.confirm} onChange={onChange} error={errors.confirm} />
        <label className="check">
          <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} />
          <span>I have read the <Link to="/privacy" target="_blank">privacy notice</Link> and agree to how my data is used.</span>
        </label>
        {errors.consent && <small className="error-text" role="alert">{errors.consent}</small>}
        <button className="btn btn-primary" disabled={busy}>{busy ? 'Creating account...' : 'Create account'}</button>
      </form>
      <p className="muted center-text">Already registered? <Link to="/login">Log in</Link></p>
    </section>
  );
}
