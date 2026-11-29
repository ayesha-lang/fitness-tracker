import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api, { getError } from '../../services/api.js';
import { useAuth } from '../../context/AuthContext.jsx';
import Avatar from '../../components/Avatar.jsx';
import Field from '../../components/Field.jsx';
import Banner from '../../components/Banner.jsx';
import cover from '../../assets/img/auth.svg';

export default function Profile() {
  const { user, setUser, logout } = useAuth();
  const navigate = useNavigate();
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({ name: user.name, username: user.username });
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState('');
  const [msg, setMsg] = useState(null);
  const [errors, setErrors] = useState({});
  const [pw, setPw] = useState({ currentPassword: '', newPassword: '' });
  const [pwMsg, setPwMsg] = useState(null);
  const [pwErrors, setPwErrors] = useState({});

  useEffect(() => {
    if (!file) { setPreview(''); return; }
    const url = URL.createObjectURL(file);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  const save = async (e) => {
    e.preventDefault();
    setMsg(null); setErrors({});
    const fd = new FormData();
    fd.append('name', form.name); fd.append('username', form.username);
    if (file) fd.append('profileImage', file);
    try {
      const r = await api.put('/users/profile', fd);
      setUser(r.data.data); setEditing(false); setFile(null);
      setMsg({ type: 'success', text: 'Profile updated.' });
    } catch (err) { const g = getError(err); setMsg({ type: 'error', text: g.message }); setErrors(g.fields); }
  };

  const changePassword = async (e) => {
    e.preventDefault();
    setPwMsg(null); setPwErrors({});
    try {
      await api.put('/users/password', pw);
      setPw({ currentPassword: '', newPassword: '' });
      setPwMsg({ type: 'success', text: 'Password updated.' });
    } catch (err) { const g = getError(err); setPwMsg({ type: 'error', text: g.message }); setPwErrors(g.fields); }
  };

  const onLogout = async () => { await logout(); navigate('/login'); };

  return (
    <>
      <Banner image={cover} title="My profile" />
      <section className="card">
        <div className="profile-head">
          {preview ? <img className="avatar" style={{ width: 88, height: 88 }} src={preview} alt="New profile preview" /> : <Avatar user={user} size={88} />}
          <div>
            <h1>{user.name}</h1>
            <p className="muted">@{user.username}</p>
            <p className="muted">{user.email} - Joined {new Date(user.createdAt).toLocaleDateString()}</p>
          </div>
        </div>
        {msg && <div className={`alert alert-${msg.type}`} role="status">{msg.text}</div>}
        {!editing ? (
          <button className="btn btn-primary" onClick={() => setEditing(true)}>Edit profile</button>
        ) : (
          <form onSubmit={save} noValidate>
            <Field label="Full name" id="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} error={errors.name} />
            <Field label="Username" id="username" autoCapitalize="none" value={form.username} onChange={(e) => setForm({ ...form, username: e.target.value })} error={errors.username} />
            <Field label="Profile picture" id="profileImage">
              <input id="profileImage" type="file" accept="image/jpeg,image/png,image/webp" onChange={(e) => setFile(e.target.files[0] || null)} />
            </Field>
            <div className="row">
              <button className="btn btn-primary">Save changes</button>
              <button type="button" className="btn btn-ghost" onClick={() => { setEditing(false); setFile(null); }}>Cancel</button>
            </div>
          </form>
        )}
      </section>

      {/* Mobile par top menu nahi hota, isliye Settings/Support/Privacy/Logout yahan hain */}
      <section className="card more-only-mobile">
        <h2>More</h2>
        <div className="more-links">
          <Link to="/settings">Settings <span aria-hidden="true">›</span></Link>
          <Link to="/support">Support and feedback <span aria-hidden="true">›</span></Link>
          <Link to="/privacy">Privacy notice <span aria-hidden="true">›</span></Link>
          <button onClick={onLogout}>Log out <span aria-hidden="true">›</span></button>
        </div>
      </section>

      <section className="card">
        <h2>Change password</h2>
        {pwMsg && <div className={`alert alert-${pwMsg.type}`} role="status">{pwMsg.text}</div>}
        <form onSubmit={changePassword} noValidate>
          <Field label="Current password" id="currentPassword" type="password" autoComplete="current-password" value={pw.currentPassword} onChange={(e) => setPw({ ...pw, currentPassword: e.target.value })} error={pwErrors.currentPassword} />
          <Field label="New password" id="newPassword" type="password" autoComplete="new-password" value={pw.newPassword} onChange={(e) => setPw({ ...pw, newPassword: e.target.value })} error={pwErrors.newPassword} />
          <button className="btn btn-primary">Update password</button>
        </form>
      </section>
    </>
  );
}