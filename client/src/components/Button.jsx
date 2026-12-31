export function Button({ loading = false, children, ...props }) {
  return (
    <button className="button" disabled={loading} {...props}>
      {loading ? 'Please wait…' : children}
    </button>
  );
}
