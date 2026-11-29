const ICONS = {
  strength: ['#8b5cf6', '#4c1d95', (
    <g transform="rotate(-20 32 32)">
      <rect x="9" y="25" width="6" height="14" rx="2" fill="#e9d5ff" /><rect x="15" y="20" width="6" height="24" rx="2" fill="#fff" />
      <rect x="21" y="30" width="22" height="4" rx="2" fill="#ddd6fe" />
      <rect x="43" y="20" width="6" height="24" rx="2" fill="#fff" /><rect x="49" y="25" width="6" height="14" rx="2" fill="#e9d5ff" />
    </g>)],
  cardio: ['#ec4899', '#7c3aed', (
    <>
      <path d="M32 50C10 34 14 16 26 16c4 0 6 3 6 5 0-2 2-5 6-5 12 0 16 18-6 34z" fill="#fff" />
      <path d="M14 32h10l4-8 6 16 4-8h12" fill="none" stroke="#a855f7" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </>)],
  flexibility: ['#38bdf8', '#7c3aed', (
    <>
      <circle cx="32" cy="16" r="6" fill="#fff" />
      <path d="M32 24v14M32 28L16 18M32 28l16-10M32 38L22 54M32 38l10 16" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    </>)],
  other: ['#a855f7', '#312e81', (
    <>
      <circle cx="32" cy="32" r="18" fill="none" stroke="#fff" strokeWidth="4" />
      <path d="M32 20v13l9 5" fill="none" stroke="#f0abfc" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    </>)],
  breakfast: ['#f59e0b', '#c2410c', (
    <>
      <path d="M14 34c0-12 10-18 20-18 12 0 18 8 16 18-2 10-12 16-22 14-8-2-14-6-14-14z" fill="#fff" />
      <circle cx="32" cy="33" r="9" fill="#fbbf24" />
    </>)],
  lunch: ['#22c55e', '#14532d', (
    <>
      <path d="M12 30h40c0 12-8 20-20 20S12 42 12 30z" fill="#fff" />
      <path d="M24 24c0-4 4-4 4-8M34 24c0-4 4-4 4-8" fill="none" stroke="#bbf7d0" strokeWidth="3" strokeLinecap="round" />
      <circle cx="26" cy="34" r="3" fill="#ef4444" /><circle cx="36" cy="36" r="3" fill="#f97316" />
    </>)],
  dinner: ['#6366f1', '#312e81', (
    <>
      <circle cx="32" cy="32" r="16" fill="#fff" /><circle cx="32" cy="32" r="9" fill="none" stroke="#c7d2fe" strokeWidth="3" />
      <path d="M10 14v14M14 14v14M18 14v14M14 28v22" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M54 14c-4 4-4 14 0 16v20" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" />
    </>)],
  snack: ['#ef4444', '#7f1d1d', (
    <>
      <path d="M32 20c-6-5-18-2-18 12 0 12 8 20 14 18 2-1 2-1 4 0 6 2 14-6 14-18 0-14-12-17-14-12z" fill="#fff" />
      <path d="M32 20c0-6 3-10 8-11-1 5-3 9-8 11z" fill="#86efac" />
    </>)],
};

export default function TypeIcon({ name, size = 44 }) {
  const key = ICONS[name] ? name : 'other';
  const [a, b, body] = ICONS[key];
  const id = 'ti-' + key;
  return (
    <svg className="icon-img" width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" focusable="false">
      <defs><linearGradient id={id} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={a} /><stop offset="1" stopColor={b} /></linearGradient></defs>
      <rect width="64" height="64" rx="16" fill={`url(#${id})`} />
      {body}
    </svg>
  );
}