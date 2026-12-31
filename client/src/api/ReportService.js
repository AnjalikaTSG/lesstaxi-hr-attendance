import { ApiClient } from './ApiClient';

class ReportService extends ApiClient {
  monthly(employeeId, month) {
    return this.request('get', `/reports/monthly?${new URLSearchParams({ employeeId, month })}`);
  }
}

export const reportService = new ReportService();
