import { useEffect, useState } from 'react';
import { employeeService } from '../api/EmployeeService';

// Searches on the server, so it stays fast with many employees
export function EmployeePicker({ onSelect }) {
  const [text, setText] = useState('');
  const [selected, setSelected] = useState(false);
  const [matches, setMatches] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    setMatches(null);
    setError('');
    if (selected || text.trim().length < 2) return undefined;

    let active = true;
    // Wait until typing pauses before calling the API
    const timer = setTimeout(() => {
      employeeService.list(text.trim(), 10)
        .then((data) => { if (active) setMatches(data.employees); })
        .catch((err) => { if (active) setError(err.message); });
    }, 300);
    return () => { active = false; clearTimeout(timer); };
  }, [text, selected]);

  const change = (event) => {
    setText(event.target.value);
    setSelected(false);
    onSelect('');
  };

  const choose = (employee) => {
    setText(`${employee.fullName} (${employee.employeeId})`);
    setSelected(true);
    onSelect(employee._id);
  };

  return (
    <div className="picker">
      <label className="field">Employee
        <input type="search" value={text} onChange={change} placeholder="Type name or employee number" />
      </label>
      {error && <p className="error">{error}</p>}
      {matches && (
        <ul className="matches">
          {matches.map((e) => (
            <li key={e._id}>
              <button type="button" onClick={() => choose(e)}>{e.fullName} ({e.employeeId})</button>
            </li>
          ))}
          {!matches.length && <li>No employees found</li>}
        </ul>
      )}
    </div>
  );
}
