import { Link, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export function Layout() {
  const { user, logout } = useAuth();
  return (
    <>
      <nav className="nav">
        {user.role === 'admin'
          ? <><Link to="/employees">Employees</Link><Link to="/reports">Monthly report</Link></>
          : <Link to="/attendance">My attendance</Link>}
        <span>{user.fullName}</span>
        <button onClick={logout}>Log out</button>
      </nav>
      <main className="page"><Outlet /></main>
    </>
  );
}
