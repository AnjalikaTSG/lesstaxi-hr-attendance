import { useCallback, useEffect, useState } from 'react';
import { attendanceService } from '../api/AttendanceService';
import { Button } from '../components/Button';
import { SessionTable } from '../components/SessionTable';

export function AttendancePage() {
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const load = useCallback(
    () => attendanceService.overview().then(setData).catch((err) => setError(err.message)),
    [],
  );

  useEffect(() => { load(); }, [load]);

  const toggle = async () => {
    setBusy(true);
    setError('');
    try {
      await (data.checkedIn ? attendanceService.checkOut() : attendanceService.checkIn());
    } catch (err) {
      setError(err.message);
    }
    await load();
    setBusy(false);
  };

  if (!data) return <p>{error || 'Loading…'}</p>;

  return (
    <>
      <div className="toolbar">
        <h1>My attendance</h1>
        <Button loading={busy} onClick={toggle}>{data.checkedIn ? 'Check out' : 'Check in'}</Button>
      </div>
      <p>You are currently <strong>{data.checkedIn ? 'checked in' : 'checked out'}</strong>.</p>
      {error && <p className="error" role="alert">{error}</p>}
      <h2>Today</h2>
      <SessionTable sessions={data.history.filter((s) => s.workDate === data.today)} emptyText="No sessions today." />
      <h2>History</h2>
      <SessionTable sessions={data.history} emptyText="No attendance yet." />
    </>
  );
}
