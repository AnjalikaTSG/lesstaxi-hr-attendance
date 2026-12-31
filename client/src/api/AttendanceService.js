import { ApiClient } from './ApiClient';

class AttendanceService extends ApiClient {
  overview() { return this.request('get', '/attendance/me'); }
  checkIn() { return this.request('post', '/attendance/check-in'); }
  checkOut() { return this.request('post', '/attendance/check-out'); }
}

export const attendanceService = new AttendanceService();
