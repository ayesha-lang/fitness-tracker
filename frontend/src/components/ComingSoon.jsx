// Members 2-4 ke placeholder pages ke liye. Apna page banate waqt is component ko hata dein.
export default function ComingSoon({ title, owner, todo = [] }) {
  return (
    <section className="card">
      <span className="chip chip-purple">{owner}</span>
      <h1>{title}</h1>
      <p className="muted">Ye page abhi banana baaki hai.</p>
      {todo.length > 0 && <ul className="plain-list">{todo.map((t) => <li key={t}>- {t}</li>)}</ul>}
    </section>
  );
}
