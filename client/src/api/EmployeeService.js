import { ApiClient } from './ApiClient';

class EmployeeService extends ApiClient {
  list(search) { return this.request('get', `/employees?search=${encodeURIComponent(search)}`); }
  get(id) { return this.request('get', `/employees/${id}`); }
  create(data) { return this.request('post', '/employees', data); }
  update(id, data) { return this.request('put', `/employees/${id}`, data); }
  deactivate(id) { return this.request('patch', `/employees/${id}/deactivate`); }
}

export const employeeService = new EmployeeService();
