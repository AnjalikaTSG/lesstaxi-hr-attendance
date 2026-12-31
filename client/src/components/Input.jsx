export function Input({ label, name, error, ...props }) {
  return (
    <label className="field" htmlFor={name}>
      {label}
      <input id={name} name={name} aria-invalid={Boolean(error)} {...props} />
      {error && <small className="error">{error}</small>}
    </label>
  );
}
