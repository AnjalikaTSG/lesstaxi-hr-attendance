import { useNavigate } from 'react-router-dom';
import { FormCard } from '../components/FormCard';
import { Input } from '../components/Input';
import { useAuth } from '../context/AuthContext';
import { useForm } from '../hooks/useForm';

export function ChangePasswordPage() {
  const { changePassword } = useAuth();
  const navigate = useNavigate();
  const form = useForm({ currentPassword: '', newPassword: '' }, async (values) => {
    await changePassword(values);
    navigate('/');
  });

  return (
    <FormCard title="Change password" form={form} submitLabel="Update password">
      <Input label="Current password" name="currentPassword" type="password" value={form.values.currentPassword} onChange={form.handleChange} />
      <Input label="New password (8+ characters, letters and numbers)" name="newPassword" type="password" minLength={8} value={form.values.newPassword} onChange={form.handleChange} />
    </FormCard>
  );
}
