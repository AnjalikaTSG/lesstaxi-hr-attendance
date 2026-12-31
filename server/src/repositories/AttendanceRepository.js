import { Attendance } from '../models/Attendance.js';
import { BaseRepository } from './BaseRepository.js';

export class AttendanceRepository extends BaseRepository {
  constructor() {
    super(Attendance);
  }

  closeOpenSession(employee, checkOut) {
    return this.model.findOneAndUpdate({ employee, checkOut: null }, { checkOut }, { returnDocument: 'after' });
  }

  findRecent(employee, limit = 200) {
    return this.find({ employee }, { checkIn: -1 }).limit(limit);
  }
}
