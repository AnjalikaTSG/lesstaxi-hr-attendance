import { ROLES } from '../models/User.js';
import { toWorkDate } from '../utils/date.js';

const DAY = 24 * 60 * 60 * 1000;

export class DashboardService {
  constructor({ userRepository, attendanceRepository }) {
    this.users = userRepository;
    this.sessions = attendanceRepository;
  }

  async summary() {
    const dates = Array.from({ length: 7 }, (_, i) => toWorkDate(new Date(Date.now() - (6 - i) * DAY)));
    const [employees, sessions] = await Promise.all([
      this.users.find({ role: ROLES.EMPLOYEE }),
      this.sessions.find({ workDate: { $gte: dates[0] } }),
    ]);

    const active = employees.filter((e) => e.isActive);
    const activeIds = new Set(active.map((e) => String(e._id)));
    const current = sessions.filter((s) => activeIds.has(String(s.employee)));
    const todays = current.filter((s) => s.workDate === dates[6]);
    const present = new Set(todays.map((s) => String(s.employee)));

    const departments = {};
    for (const { department } of active) departments[department] = (departments[department] ?? 0) + 1;

    return {
      totals: {
        employees: employees.length,
        active: active.length,
        checkedIn: current.filter((s) => !s.checkOut).length,
        notInToday: active.length - present.size,
      },
      byDepartment: Object.entries(departments).map(([label, value]) => ({ label, value })),
      dailyHours: dates.map((date) => {
        const ms = sessions.filter((s) => s.workDate === date && s.checkOut)
          .reduce((sum, s) => sum + (s.checkOut - s.checkIn), 0);
        return { label: date.slice(5), value: Math.round(ms / 360000) / 10 };
      }),
    };
  }
}
