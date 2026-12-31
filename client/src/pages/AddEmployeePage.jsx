import { useState } from 'react';
import { Link } from 'react-router-dom';
import { employeeService } from '../api/EmployeeService';
import { EmployeeForm } from '../components/EmployeeForm';

export function AddEmployeePage() {
  const [result, setResult] = useState(null);

  if (result) {
    return (
      <section className="card wide">
        <h1>Employee created</h1>
        <p>Email: {result.employee.email}</p>
        <p>Temporary password: <code>{result.temporaryPassword}</code></p>
        <p>{result.emailSent ? 'The login details were emailed.' : 'Email was not sent. Share the password yourself.'}</p>
        <p>Copy it now. It will not be shown again.</p>
        <Link to="/employees">Back to employees</Link>
      </section>
    );
  }

  return (
    <>
      <h1>Add employee</h1>
      <EmployeeForm submitLabel="Create employee" onSubmit={async (values) => setResult(await employeeService.create(values))} />
    </>
  );
}
