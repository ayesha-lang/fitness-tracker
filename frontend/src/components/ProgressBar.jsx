export default function ProgressBar({ value, max = 100, label, color }) {
  const pct = Math.max(0, Math.min(100, max ? (value / max) * 100 : 0));
  return (
    <div className="pbar" role="progressbar" aria-valuenow={Math.round(pct)} aria-valuemin="0" aria-valuemax="100" aria-label={label}>
      <div className="pbar-fill" style={{ width: pct + '%', background: color }} />
    </div>
  );
}
