const toMinutes = (milliseconds) => Math.floor(milliseconds / 60000);

export class ReportService {
  constructor({ employeeService, attendanceRepository }) {
    this.employees = employeeService;
    this.sessions = attendanceRepository;
  }

  async monthly(employeeId, month) {
    const employee = await this.employees.get(employeeId);
    const sessions = await this.sessions.findByMonth(employee.id, month);

    const days = new Map();
    for (const session of sessions) {
      const day = days.get(session.workDate) ?? { date: session.workDate, sessions: [], milliseconds: 0 };
      day.sessions.push(session);
      // Open sessions are listed but not counted until check-out
      if (session.checkOut) day.milliseconds += session.checkOut - session.checkIn;
      days.set(session.workDate, day);
    }

    const list = [...days.values()];
    return {
      employee,
      month,
      days: list.map(({ milliseconds, ...day }) => ({ ...day, totalMinutes: toMinutes(milliseconds) })),
      // Add milliseconds first, so seconds are not lost by rounding each day
      totalMinutes: toMinutes(list.reduce((sum, day) => sum + day.milliseconds, 0)),
    };
  }
}
