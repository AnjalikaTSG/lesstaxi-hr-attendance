export function Select({ label, name, options, placeholder, error, ...props }) {
  return (
    <label className="field" htmlFor={name}>
      {label}
      <select id={name} name={name} aria-invalid={Boolean(error)} {...props}>
        <option value="">{placeholder}</option>
        {options.map((option) => <option key={option} value={option}>{option}</option>)}
      </select>
      {error && <small className="error">{error}</small>}
    </label>
  );
}
