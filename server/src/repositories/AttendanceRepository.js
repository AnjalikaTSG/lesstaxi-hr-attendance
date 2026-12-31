import { Attendance } from '../models/Attendance.js';
import { BaseRepository } from './BaseRepository.js';

export class AttendanceRepository extends BaseRepository {
  constructor() {
    super(Attendance);
  }

  closeOpenSession(employee, checkOut) {
    return this.model.findOneAndUpdate({ employee, checkOut: null }, { checkOut }, { returnDocument: 'after' });
  }

  findByMonth(employee, month) {
    const range = { $gte: `${month}-01`, $lte: `${month}-31` };
    return this.find({ employee, workDate: range }, { checkIn: 1 });
  }

  findRecent(employee, limit = 200) {
    return this.find({ employee }, { checkIn: -1 }).limit(limit);
  }
}
