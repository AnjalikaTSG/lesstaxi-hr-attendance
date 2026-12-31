import { useEffect, useState } from 'react';
import { employeeService } from '../api/EmployeeService';
import { useForm } from '../hooks/useForm';
import { validateEmployee } from '../utils/validation';
import { Button } from './Button';
import { Input } from './Input';
import { Select } from './Select';

const FIELDS = [
  ['employeeId', 'Employee ID', 'text', 'EMP1001'], ['fullName', 'Full name'], ['email', 'Email', 'email'],
  ['phone', 'Phone', 'tel', '0771234567'], ['nic', 'NIC number', 'text', '991234567V or 199912345678'],
];
const NAMES = [...FIELDS.map(([name]) => name), 'department', 'designation'];

// Shared by the add and edit screens
export function EmployeeForm({ initial = {}, submitLabel, onSubmit }) {
  const [departments, setDepartments] = useState({});
  const [loadError, setLoadError] = useState('');
  const form = useForm(Object.fromEntries(NAMES.map((n) => [n, initial[n] ?? ''])), onSubmit, validateEmployee);

  useEffect(() => {
    employeeService.options().then((data) => setDepartments(data.departments)).catch((err) => setLoadError(err.message));
  }, []);

  // A new department clears the old designation
  const changeDepartment = (event) => {
    form.handleChange(event);
    form.setValues((current) => ({ ...current, designation: '' }));
  };

  const field = (name) => ({ name, value: form.values[name], error: form.errors[name], onChange: form.handleChange });
  const message = loadError || form.error;

  return (
    <form className="card wide" onSubmit={form.handleSubmit} noValidate>
      {message && <p className="error" role="alert">{message}</p>}
      {FIELDS.map(([name, label, type = 'text', placeholder]) => (
        <Input key={name} label={label} type={type} placeholder={placeholder} {...field(name)} />
      ))}
      <Select label="Department" placeholder="Select a department" options={Object.keys(departments)}
        {...field('department')} onChange={changeDepartment} />
      <Select label="Designation" placeholder="Select a designation" options={departments[form.values.department] ?? []}
        disabled={!form.values.department} {...field('designation')} />
      <Button type="submit" loading={form.submitting}>{submitLabel}</Button>
    </form>
  );
}
