// Chhote shared helpers (dates, numbers, field picking)
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

exports.DATE_RE = DATE_RE;

exports.pick = (obj, keys) => keys.reduce((o, k) => (obj && obj[k] !== undefined ? ((o[k] = obj[k]), o) : o), {});

// 'YYYY-MM-DD' ko din ke dopahar (12:00 UTC) par save karte hain, taake timezone se din na badle
exports.parseDate = (v) => {
  if (!v) return null;
  const s = String(v);
  const d = DATE_RE.test(s) ? new Date(s + 'T12:00:00Z') : new Date(s);
  return isNaN(d) ? null : d;
};

exports.dayRange = (str) => {
  if (!DATE_RE.test(String(str))) return null;
  const start = new Date(str + 'T00:00:00Z');
  return isNaN(start) ? null : [start, new Date(start.getTime() + 86400000)];
};

exports.todayStr = () => new Date().toISOString().slice(0, 10);
exports.isoDay = (d) => new Date(d).toISOString().slice(0, 10);

// from/to ('YYYY-MM-DD') se Mongo date filter
exports.rangeFilter = (from, to) => {
  const f = {};
  if (DATE_RE.test(String(from || ''))) f.$gte = new Date(from + 'T00:00:00Z');
  if (DATE_RE.test(String(to || ''))) f.$lt = new Date(new Date(to + 'T00:00:00Z').getTime() + 86400000);
  return Object.keys(f).length ? f : null;
};

// Valid number ya undefined
exports.num = (v) => {
  if (v === undefined || v === null || v === '') return undefined;
  const n = Number(v);
  return Number.isFinite(n) ? n : undefined;
};

exports.round = (n, d = 1) => Math.round((Number(n) || 0) * 10 ** d) / 10 ** d;

exports.escapeRegex = (s) => String(s).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// Start se aaj tak ke saare din (YYYY-MM-DD) ki list
exports.dayList = (days) => {
  const out = [];
  const now = Date.now();
  for (let i = days - 1; i >= 0; i--) out.push(new Date(now - i * 86400000).toISOString().slice(0, 10));
  return out;
};
