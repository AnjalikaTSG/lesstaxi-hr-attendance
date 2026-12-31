import { Navigate } from 'react-router-dom';
import { Button } from '../components/Button';
import { useAuth } from '../context/AuthContext';

export function HomePage() {
  const { user, logout } = useAuth();
  if (user.role === 'admin') return <Navigate to="/employees" replace />;

  return (
    <main className="center">
      <section className="card">
        <h1>Welcome, {user.fullName}</h1>
        <p>Role: {user.role}</p>
        <Button onClick={logout}>Log out</Button>
      </section>
    </main>
  );
}
