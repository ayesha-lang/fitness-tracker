// Chhote SVG charts (koi library nahi). Mobile par width 100% hoti hai.
// points: [{ label, value }]
const W = 600;
const H = 220;
const P = { l: 40, r: 14, t: 14, b: 28 };

const niceMax = (m) => (m <= 0 ? 10 : Math.ceil(m / 10 ** Math.floor(Math.log10(m)) * 1.0) * 10 ** Math.floor(Math.log10(m)));

function Axes({ max, labels }) {
  const ticks = [0, 0.5, 1];
  return (
    <>
      {ticks.map((t) => {
        const y = P.t + (H - P.t - P.b) * (1 - t);
        return (
          <g key={t}>
            <line x1={P.l} x2={W - P.r} y1={y} y2={y} stroke="var(--border)" />
            <text x={P.l - 6} y={y + 4} textAnchor="end" fontSize="11" fill="var(--text-muted)">{Math.round(max * t)}</text>
          </g>
        );
      })}
      {labels.map((l, i) => (
        <text key={i} x={l.x} y={H - 8} textAnchor="middle" fontSize="11" fill="var(--text-muted)">{l.text}</text>
      ))}
    </>
  );
}

const pickLabels = (points, xs) => {
  const step = Math.max(1, Math.ceil(points.length / 6));
  return points.map((p, i) => ({ x: xs[i], text: p.label })).filter((_, i) => i % step === 0);
};

export function LineChart({ points, unit = '', ariaLabel = 'Line chart' }) {
  if (!points || points.length < 2) return <p className="muted">Add at least two entries to see a chart.</p>;
  const vals = points.map((p) => p.value);
  const lo = Math.min(...vals);
  const hi = Math.max(...vals);
  const pad = (hi - lo) * 0.2 || 1;
  const min = Math.floor(lo - pad);
  const max = Math.ceil(hi + pad);
  const xs = points.map((_, i) => P.l + ((W - P.l - P.r) * i) / (points.length - 1));
  const y = (v) => P.t + (H - P.t - P.b) * (1 - (v - min) / (max - min));
  const path = points.map((p, i) => `${i ? 'L' : 'M'}${xs[i]},${y(p.value)}`).join(' ');
  const area = `${path} L${xs[xs.length - 1]},${H - P.b} L${xs[0]},${H - P.b} Z`;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label={ariaLabel}>
      {[0, 0.5, 1].map((t) => {
        const yy = P.t + (H - P.t - P.b) * (1 - t);
        return (
          <g key={t}>
            <line x1={P.l} x2={W - P.r} y1={yy} y2={yy} stroke="var(--border)" />
            <text x={P.l - 6} y={yy + 4} textAnchor="end" fontSize="11" fill="var(--text-muted)">{Math.round(min + (max - min) * t)}</text>
          </g>
        );
      })}
      <defs>
        <linearGradient id="lcFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="var(--primary-glow)" stopOpacity="0.35" /><stop offset="1" stopColor="var(--primary-glow)" stopOpacity="0" /></linearGradient>
      </defs>
      <path d={area} fill="url(#lcFill)" />
      <path d={path} fill="none" stroke="var(--primary-glow)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      {points.map((p, i) => (
        <circle key={i} cx={xs[i]} cy={y(p.value)} r="4" fill="var(--primary-glow)"><title>{`${p.label}: ${p.value}${unit}`}</title></circle>
      ))}
      {pickLabels(points, xs).map((l, i) => (
        <text key={i} x={l.x} y={H - 8} textAnchor="middle" fontSize="11" fill="var(--text-muted)">{l.text}</text>
      ))}
    </svg>
  );
}

export function BarChart({ points, unit = '', color = 'var(--primary-glow)', ariaLabel = 'Bar chart' }) {
  if (!points || !points.length) return <p className="muted">No data yet.</p>;
  const max = niceMax(Math.max(...points.map((p) => p.value), 1));
  const slot = (W - P.l - P.r) / points.length;
  const bw = Math.min(28, slot * 0.7);
  const xs = points.map((_, i) => P.l + slot * i + slot / 2);

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label={ariaLabel}>
      <Axes max={max} labels={pickLabels(points, xs)} />
      {points.map((p, i) => {
        const h = ((H - P.t - P.b) * p.value) / max;
        return (
          <rect key={i} x={xs[i] - bw / 2} y={H - P.b - h} width={bw} height={Math.max(h, p.value ? 2 : 0)} rx="4" fill={color}>
            <title>{`${p.label}: ${p.value}${unit}`}</title>
          </rect>
        );
      })}
    </svg>
  );
}
