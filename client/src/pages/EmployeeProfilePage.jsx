import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { employeeService } from '../api/EmployeeService';
import { Button } from '../components/Button';
import { EmployeeForm } from '../components/EmployeeForm';

export function EmployeeProfilePage() {
  const { id } = useParams();
  const [employee, setEmployee] = useState(null);
  const [message, setMessage] = useState('');

  useEffect(() => {
    employeeService.get(id)
      .then((data) => setEmployee(data.employee))
      .catch((err) => setMessage(err.message));
  }, [id]);

  if (!employee) return <p>{message || 'Loading…'}</p>;

  const save = async (values) => {
    setEmployee((await employeeService.update(id, values)).employee);
    setMessage('Changes saved');
  };

  const deactivate = async () => {
    if (!window.confirm(`Deactivate ${employee.fullName}?`)) return;
    try {
      setEmployee((await employeeService.deactivate(id)).employee);
      setMessage('Employee deactivated');
    } catch (err) {
      setMessage(err.message);
    }
  };

  return (
    <>
      <h1>{employee.fullName}</h1>
      <p>Status: {employee.isActive ? 'Active' : 'Inactive'}</p>
      {message && <p role="status">{message}</p>}
      <EmployeeForm initial={employee} submitLabel="Save changes" onSubmit={save} />
      {employee.isActive && <p><Button onClick={deactivate}>Deactivate employee</Button></p>}
    </>
  );
}
