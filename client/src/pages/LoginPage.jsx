import { Navigate } from 'react-router-dom';
import { FormCard } from '../components/FormCard';
import { Input } from '../components/Input';
import { useAuth } from '../context/AuthContext';
import { useForm } from '../hooks/useForm';

export function LoginPage() {
  const { user, login } = useAuth();
  const form = useForm({ email: '', password: '' }, login);
  if (user) return <Navigate to="/" replace />;

  return (
    <FormCard title="Sign in" form={form} submitLabel="Sign in">
      <Input label="Email" name="email" type="email" value={form.values.email} onChange={form.handleChange} />
      <Input label="Password" name="password" type="password" value={form.values.password} onChange={form.handleChange} />
    </FormCard>
  );
}
