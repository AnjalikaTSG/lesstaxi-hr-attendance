export function Input({ label, name, ...props }) {
  return (
    <label className="field" htmlFor={name}>
      {label}
      <input id={name} name={name} required {...props} />
    </label>
  );
}
