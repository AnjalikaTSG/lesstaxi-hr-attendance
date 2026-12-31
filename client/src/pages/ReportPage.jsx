import { useEffect, useState } from 'react';
import { reportService } from '../api/ReportService';
import { EmployeePicker } from '../components/EmployeePicker';
import { BarChart } from '../components/BarChart';
import { Button } from '../components/Button';
import { SessionTable } from '../components/SessionTable';
import { downloadReportPdf } from '../utils/pdf';
import { downloadReportCsv } from '../utils/export';
import { formatMinutes } from '../utils/format';

const currentMonth = new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Colombo' }).slice(0, 7);

export function ReportPage() {
  const [employeeId, setEmployeeId] = useState('');
  const [month, setMonth] = useState(currentMonth);
  const [report, setReport] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    setReport(null);
    setError('');
    if (employeeId && month) {
      reportService.monthly(employeeId, month)
        .then((data) => { if (active) setReport(data); })
        .catch((err) => { if (active) setError(err.message); });
    }
    return () => { active = false; };
  }, [employeeId, month]);

  return (
    <>
      <h1>Monthly report</h1>
      <div className="filters">
        <EmployeePicker onSelect={setEmployeeId} />
        <label className="field">Month
          <input type="month" value={month} onChange={(e) => setMonth(e.target.value)} />
        </label>
      </div>
      {error && <p className="error" role="alert">{error}</p>}
      {report && (
        <>
          <h2>Total for the month: {formatMinutes(report.totalMinutes)}</h2>
          <p>{report.employee.fullName} ({report.employee.employeeId}), {report.month}</p>
          <div className="actions">
            <Button onClick={() => downloadReportCsv(report)}>Export CSV</Button>
            <Button onClick={() => downloadReportPdf(report)}>Download PDF</Button>
          </div>
          {report.days.length > 0 && (
            <BarChart title="Hours per day"
              data={report.days.map((d) => ({ label: d.date.slice(5), value: Math.round(d.totalMinutes / 6) / 10 }))} />
          )}
          {!report.days.length && <p>No attendance in this month.</p>}
          {report.days.map((day) => (
            <section key={day.date}>
              <h3>{day.date}: {formatMinutes(day.totalMinutes)}</h3>
              <SessionTable sessions={day.sessions} emptyText="" />
            </section>
          ))}
        </>
      )}
    </>
  );
}
