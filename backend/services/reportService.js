// CSV banana. Excel formula injection se bachne ke liye = + - @ se shuru hone wale text ke aage ' lagta hai.
const cell = (v) => {
  let s = v === undefined || v === null ? '' : v instanceof Date ? v.toISOString().slice(0, 10) : String(v);
  if (/^[=+\-@\t\r]/.test(s)) s = "'" + s;
  return '"' + s.replace(/"/g, '""') + '"';
};

exports.toCsv = (rows, columns) => {
  const cols = columns || (rows.length ? Object.keys(rows[0]) : []);
  return [cols.map(cell).join(','), ...rows.map((r) => cols.map((c) => cell(r[c])).join(','))].join('\r\n');
};
