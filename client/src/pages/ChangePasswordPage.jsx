import { useNavigate } from 'react-router-dom';
import { FormCard } from '../components/FormCard';
import { Input } from '../components/Input';
import { useAuth } from '../context/AuthContext';
import { useForm } from '../hooks/useForm';

import { validatePasswordChange } from '../utils/validation';

export function ChangePasswordPage() {
  const { changePassword } = useAuth();
  const navigate = useNavigate();
  const form = useForm({ currentPassword: '', newPassword: '', confirmPassword: '' }, async (values) => {
    await changePassword(values);
    navigate('/');
  }, validatePasswordChange);

  return (
    <FormCard title="Change password" form={form} submitLabel="Update password">
      <Input label="Current password" name="currentPassword" error={form.errors.currentPassword} type="password" value={form.values.currentPassword} onChange={form.handleChange} />
      <Input label="New password (8+ characters, letters and numbers)" name="newPassword" error={form.errors.newPassword} type="password" minLength={8} value={form.values.newPassword} onChange={form.handleChange} />
      <Input label="Confirm new password" name="confirmPassword" type="password" error={form.errors.confirmPassword} value={form.values.confirmPassword} onChange={form.handleChange} />
    </FormCard>
  );
}
