import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const MAIN_PAGES = ['/dashboard', '/employees', '/attendance'];

export function Layout() {
  const { user, logout } = useAuth();
  const { pathname } = useLocation();
  return (
    <>
      <nav className="nav">
        <strong className="brand">LessTaxi HR</strong>
        {user.role === 'admin'
          ? <><NavLink to="/dashboard">Dashboard</NavLink><NavLink to="/employees">Employees</NavLink><NavLink to="/reports">Monthly report</NavLink></>
          : <NavLink to="/attendance">My attendance</NavLink>}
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
