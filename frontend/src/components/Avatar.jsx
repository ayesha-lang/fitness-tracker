import { API } from '../services/api.js';

export default function Avatar({ user, size = 44 }) {
  const style = { width: size, height: size, fontSize: size * 0.42 };
  if (user?.profileImage) return <img className="avatar" style={style} src={API + user.profileImage} alt={user.name} />;
  return <div className="avatar avatar-fallback" style={style} aria-label={user?.name}>{user?.name?.[0]?.toUpperCase() || '?'}</div>;
}
