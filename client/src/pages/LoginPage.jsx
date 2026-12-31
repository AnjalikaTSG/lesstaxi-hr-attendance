import { Navigate } from 'react-router-dom';
import { FormCard } from '../components/FormCard';
import { Input } from '../components/Input';
import { PasswordInput } from '../components/PasswordInput';
import { useAuth } from '../context/AuthContext';
import { useForm } from '../hooks/useForm';

import { validateLogin } from '../utils/validation';

export function LoginPage() {
  const { user, login } = useAuth();
  const form = useForm({ email: '', password: '' }, login, validateLogin);
  if (user) return <Navigate to="/" replace />;

  return (
    <FormCard title="Sign in" form={form} submitLabel="Sign in">
      <Input label="Email" name="email" error={form.errors.email} type="email" value={form.values.email} onChange={form.handleChange} />
      <PasswordInput label="Password" name="password" error={form.errors.password} value={form.values.password} onChange={form.handleChange} />
    </FormCard>
  );
}
