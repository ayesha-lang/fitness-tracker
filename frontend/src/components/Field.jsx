// Label + input + error message ek saath (accessible)
export default function Field({ label, id, error, hint, children, ...props }) {
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      {children || <input id={id} name={id} aria-invalid={!!error} aria-describedby={error ? id + '-err' : undefined} {...props} />}
      {hint && !error && <small className="muted">{hint}</small>}
      {error && <small id={id + '-err'} className="error-text" role="alert">{error}</small>}
    </div>
  );
}
