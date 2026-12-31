import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export function HomePage() {
  const { user } = useAuth();
  return <Navigate to={user.role === 'admin' ? '/employees' : '/attendance'} replace />;
}
