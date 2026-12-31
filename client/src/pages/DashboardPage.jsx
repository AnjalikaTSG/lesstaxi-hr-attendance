import { useEffect, useState } from 'react';
import { dashboardService } from '../api/DashboardService';
import { BarChart } from '../components/BarChart';

const CARDS = [['employees', 'Total employees'], ['active', 'Active'], ['checkedIn', 'Checked in now'], ['notInToday', 'Not checked in today']];

export function DashboardPage() {
  const [data, setData] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    dashboardService.summary().then(setData).catch((err) => setError(err.message));
  }, []);

  if (!data) return <p>{error || 'Loading…'}</p>;

  return (
    <>
      <h1>Dashboard</h1>
      <div className="cards">
        {CARDS.map(([key, label]) => (
          <section className="panel" key={key}><p>{label}</p><strong className="stat">{data.totals[key]}</strong></section>
        ))}
      </div>
      <BarChart title="Active employees by department" data={data.byDepartment} />
      <BarChart title="Hours worked, last 7 days" data={data.dailyHours} />
    </>
  );
}
