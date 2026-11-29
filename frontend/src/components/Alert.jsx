export default function Alert({ msg }) {
  if (!msg) return null;
  return <div className={`alert alert-${msg.type}`} role={msg.type === 'error' ? 'alert' : 'status'}>{msg.text}</div>;
}
