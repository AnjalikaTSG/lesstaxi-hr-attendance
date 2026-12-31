import { useNavigate } from 'react-router-dom';
import { FormCard } from '../components/FormCard';
import { PasswordInput } from '../components/PasswordInput';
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
      <PasswordInput label="Current password" name="currentPassword" error={form.errors.currentPassword} value={form.values.currentPassword} onChange={form.handleChange} />
      <PasswordInput label="New password (8+ characters, letters and numbers)" name="newPassword" error={form.errors.newPassword} minLength={8} value={form.values.newPassword} onChange={form.handleChange} />
      <PasswordInput label="Confirm new password" name="confirmPassword" error={form.errors.confirmPassword} value={form.values.confirmPassword} onChange={form.handleChange} />
    </FormCard>
  );
}
