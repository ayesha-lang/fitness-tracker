// Units: database mein hamesha kg/cm. Display par user ki preference ke mutabiq convert.
const KG_PER_LB = 0.45359237;
const CM_PER_IN = 2.54;

export const weightUnit = (units) => (units === 'imperial' ? 'lb' : 'kg');
export const heightUnit = (units) => (units === 'imperial' ? 'in' : 'cm');

const r1 = (n) => Math.round(n * 10) / 10;

export const toDisplayWeight = (kg, units) => (kg == null ? '' : units === 'imperial' ? r1(kg / KG_PER_LB) : r1(kg));
export const fromDisplayWeight = (v, units) => (v === '' || v == null ? undefined : units === 'imperial' ? Number(v) * KG_PER_LB : Number(v));
export const toDisplayLength = (cm, units) => (cm == null ? '' : units === 'imperial' ? r1(cm / CM_PER_IN) : r1(cm));
export const fromDisplayLength = (v, units) => (v === '' || v == null ? undefined : units === 'imperial' ? Number(v) * CM_PER_IN : Number(v));

// Date helpers ('YYYY-MM-DD')
export const today = () => new Date().toISOString().slice(0, 10);
export const dayStr = (d) => new Date(d).toISOString().slice(0, 10);
export const niceDate = (d) => new Date(d).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
export const shortDate = (s) => new Date(s + 'T12:00:00Z').toLocaleDateString(undefined, { day: 'numeric', month: 'short', timeZone: 'UTC' });
export const shiftDay = (s, n) => new Date(new Date(s + 'T12:00:00Z').getTime() + n * 86400000).toISOString().slice(0, 10);
