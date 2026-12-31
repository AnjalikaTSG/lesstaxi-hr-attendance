import { useForm } from '../hooks/useForm';
import { Button } from './Button';
import { Input } from './Input';

const FIELDS = [
  ['employeeId', 'Employee ID'], ['fullName', 'Full name'], ['email', 'Email', 'email'],
  ['phone', 'Phone', 'tel'], ['department', 'Department'], ['designation', 'Designation'],
];

// Shared by the add and edit screens
export function EmployeeForm({ initial = {}, submitLabel, onSubmit }) {
  const values = Object.fromEntries(FIELDS.map(([name]) => [name, initial[name] ?? '']));
  const form = useForm(values, onSubmit);

  return (
    <form className="card wide" onSubmit={form.handleSubmit}>
      {form.error && <p className="error" role="alert">{form.error}</p>}
      {FIELDS.map(([name, label, type = 'text']) => (
        <Input key={name} name={name} label={label} type={type} value={form.values[name]} onChange={form.handleChange} />
      ))}
      <Button type="submit" loading={form.submitting}>{submitLabel}</Button>
    </form>
  );
}
