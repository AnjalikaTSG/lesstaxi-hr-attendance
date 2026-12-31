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

    return {
      totals: {
        employees: employees.length,
        active: active.length,
        checkedIn: current.filter((s) => !s.checkOut).length,
        notInToday: active.length - present.size,
      },
    };
  }
}
