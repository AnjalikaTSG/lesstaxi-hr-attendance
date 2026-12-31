import { jsPDF } from 'jspdf';
import { autoTable } from 'jspdf-autotable';
import { formatDuration, formatMinutes, formatTime } from './format';

export function downloadReportPdf({ employee, month, days, totalMinutes }) {
  const doc = new jsPDF();
  doc.setFontSize(16);
  doc.text('LessTaxi - Monthly Attendance Report', 14, 18);
  doc.setFontSize(11);
  doc.text(`Employee: ${employee.fullName} (${employee.employeeId})`, 14, 28);
  doc.text(`Month: ${month}`, 14, 34);

  autoTable(doc, {
    startY: 40,
    head: [['Date', 'Check in', 'Check out', 'Duration']],
    body: days.flatMap((day) => [
      ...day.sessions.map((s) => [day.date, formatTime(s.checkIn), formatTime(s.checkOut), formatDuration(s.checkIn, s.checkOut)]),
      [{ content: `Total for ${day.date}`, colSpan: 3, styles: { fontStyle: 'bold' } }, formatMinutes(day.totalMinutes)],
    ]),
    foot: [[{ content: 'Total for the month', colSpan: 3 }, formatMinutes(totalMinutes)]],
    showFoot: 'lastPage',
  });

  doc.save(`attendance-${employee.employeeId}-${month}.pdf`);
}
