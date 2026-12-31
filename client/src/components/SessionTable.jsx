import { formatDuration, formatTime } from '../utils/format';

export function SessionTable({ sessions, emptyText }) {
  if (!sessions.length) return <p>{emptyText}</p>;

  return (
    <div className="table-wrap">
      <table>
        <thead><tr><th>Date</th><th>Check in</th><th>Check out</th><th>Duration</th></tr></thead>
        <tbody>
          {sessions.map((s) => (
            <tr key={s._id}>
              <td>{s.workDate}</td>
              <td>{formatTime(s.checkIn)}</td>
              <td>{formatTime(s.checkOut)}</td>
              <td>{formatDuration(s.checkIn, s.checkOut)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
