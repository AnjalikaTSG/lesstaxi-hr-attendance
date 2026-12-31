import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { employeeService } from '../api/EmployeeService';

export function EmployeesPage() {
  const [search, setSearch] = useState('');
  const [employees, setEmployees] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true; // ignore replies for an older search
    employeeService.list(search)
      .then((data) => { if (active) { setEmployees(data.employees); setError(''); } })
      .catch((err) => { if (active) setError(err.message); });
    return () => { active = false; };
  }, [search]);

  return (
    <>
      <div className="toolbar">
        <h1>Employees</h1>
        <Link className="button" to="/employees/new">Add employee</Link>
      </div>
      <input className="search" placeholder="Search by name or employee number" value={search} onChange={(e) => setSearch(e.target.value)} />
      {error && <p className="error">{error}</p>}
      <div className="table-wrap">
        <table>
          <thead><tr><th>ID</th><th>Name</th><th>Department</th><th>Status</th></tr></thead>
          <tbody>
            {employees.map((e) => (
              <tr key={e._id}>
                <td>{e.employeeId}</td>
                <td><Link to={`/employees/${e._id}`}>{e.fullName}</Link></td>
                <td>{e.department}</td>
                <td>{e.isActive ? 'Active' : 'Inactive'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {!employees.length && !error && <p>No employees found.</p>}
    </>
  );
}
