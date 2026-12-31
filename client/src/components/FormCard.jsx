import { Button } from './Button';

export function FormCard({ title, form, submitLabel, children }) {
  return (
    <main className="center">
      <form className="card" onSubmit={form.handleSubmit} noValidate>
        <h1>{title}</h1>
        {form.error && <p className="error" role="alert">{form.error}</p>}
        {children}
        <Button type="submit" loading={form.submitting}>{submitLabel}</Button>
      </form>
    </main>
  );
}
