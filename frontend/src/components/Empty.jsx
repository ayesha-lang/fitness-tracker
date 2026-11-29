import empty from '../assets/img/empty.svg';

export default function Empty({ text, children }) {
  return (
    <div className="empty">
      <img src={empty} alt="" width="140" />
      <p className="muted">{text}</p>
      {children}
    </div>
  );
}
