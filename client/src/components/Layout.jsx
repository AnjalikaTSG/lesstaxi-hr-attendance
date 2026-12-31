import { Link, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const MAIN_PAGES = ['/dashboard', '/employees', '/attendance'];

export function Layout() {
  const { user, logout } = useAuth();
  const { pathname } = useLocation();
  return (
    <>
      <nav className="nav">
        {user.role === 'admin'
          ? <><Link to="/dashboard">Dashboard</Link><Link to="/employees">Employees</Link><Link to="/reports">Monthly report</Link></>
          : <Link to="/attendance">My attendance</Link>}
        <span>{user.fullName}</span>
        <button onClick={logout}>Log out</button>
      </nav>
      <main className="page">
        {!MAIN_PAGES.includes(pathname) && <Link className="back" to="/">← Back</Link>}
        <Outlet />
      </main>
    </>
  );
}
