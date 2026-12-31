export function BarChart({ title, data }) {
  const max = Math.max(1, ...data.map((d) => d.value));

  return (
    <section className="panel">
      <h2>{title}</h2>
      {!data.length && <p>No data yet.</p>}
      {data.map(({ label, value }) => (
        <div className="bar-row" key={label}>
          <span>{label}</span>
          <div className="bar-track"><div className="bar" style={{ width: `${(value / max) * 100}%` }} /></div>
          <strong>{value}</strong>
        </div>
      ))}
    </section>
  );
}
