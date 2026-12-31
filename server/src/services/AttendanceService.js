import { ConflictError } from '../errors/AppError.js';
import { toWorkDate } from '../utils/date.js';

export class AttendanceService {
  constructor({ attendanceRepository }) {
    this.sessions = attendanceRepository;
  }

  async checkIn(employee) {
    if (await this.sessions.findOne({ employee, checkOut: null })) {
      throw new ConflictError('You are already checked in');
    }
    const now = new Date(); // server time only
    try {
      return await this.sessions.create({ employee, checkIn: now, workDate: toWorkDate(now) });
    } catch (error) {
      if (error.code === 11000) throw new ConflictError('You are already checked in');
      throw error;
    }
  }

  async checkOut(employee) {
    const session = await this.sessions.closeOpenSession(employee, new Date());
    if (!session) throw new ConflictError('You are not checked in');
    return session;
  }

  async overview(employee) {
    const [history, open] = await Promise.all([
      this.sessions.findRecent(employee),
      this.sessions.findOne({ employee, checkOut: null }),
    ]);
    return { today: toWorkDate(new Date()), checkedIn: Boolean(open), history };
  }
}
