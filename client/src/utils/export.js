import { formatDuration, formatMinutes, formatTime } from './format';

const toCell = (value) => `"${String(value).replaceAll('"', '""')}"`;

export function downloadReportCsv({ employee, month, days, totalMinutes }) {
  const rows = [
    ['Employee', employee.fullName, employee.employeeId],
    ['Date', 'Check in', 'Check out', 'Duration'],
    ...days.flatMap((day) => day.sessions.map((s) => [
      day.date, formatTime(s.checkIn), formatTime(s.checkOut), formatDuration(s.checkIn, s.checkOut),
    ])),
    ['Total', '', '', formatMinutes(totalMinutes)],
  ];
  // The first character (BOM) makes Excel read the file as UTF-8
  const csv = '\uFEFF' + rows.map((row) => row.map(toCell).join(',')).join('\r\n');
  const link = document.createElement('a');
  link.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
  link.download = `attendance-${employee.employeeId}-${month}.csv`;
  link.click();
  URL.revokeObjectURL(link.href);
}
