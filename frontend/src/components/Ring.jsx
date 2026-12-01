// Gol progress ring (dashboard par calories ke liye)
export default function Ring({ value = 0, max = 1, size = 136, stroke = 12, label, sub }) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const pct = max > 0 ? Math.min(1, value / max) : 0;
  const mid = size / 2;
  return (
    <div className="ring" style={{ width: size, height: size }} role="img" aria-label={`${Math.round(pct * 100)} percent of daily target`}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <defs>
          <linearGradient id="ring-grad" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ddd6fe" /><stop offset="1" stopColor="#f0abfc" /></linearGradient>
        </defs>
        <circle cx={mid} cy={mid} r={r} fill="none" stroke="rgba(255,255,255,.2)" strokeWidth={stroke} />
        <circle cx={mid} cy={mid} r={r} fill="none" stroke="url(#ring-grad)" strokeWidth={stroke} strokeLinecap="round"
          strokeDasharray={`${c * pct} ${c}`} transform={`rotate(-90 ${mid} ${mid})`} />
      </svg>
      <div className="ring-text"><strong>{label}</strong>{sub && <small>{sub}</small>}</div>
    </div>
  );
}