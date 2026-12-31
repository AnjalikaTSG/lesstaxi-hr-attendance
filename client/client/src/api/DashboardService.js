import { ApiClient } from './ApiClient';

class DashboardService extends ApiClient {
  summary() { return this.request('get', '/dashboard'); }
}

export const dashboardService = new DashboardService();
