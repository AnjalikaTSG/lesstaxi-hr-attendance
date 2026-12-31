import { Link, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export function Layout() {
  const { user, logout } = useAuth();
  return (
    <>
      <nav className="nav">
        <Link to="/employees">Employees</Link>
        <span>{user.fullName}</span>
        <button onClick={logout}>Log out</button>
      </nav>
      <main className="page"><Outlet /></main>
    </>
  );
}
