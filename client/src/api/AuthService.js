import { ApiClient } from './ApiClient';

class AuthService extends ApiClient {
  login(credentials) { return this.request('post', '/auth/login', credentials); }
  logout() { return this.request('post', '/auth/logout'); }
  me() { return this.request('get', '/auth/me'); }
  changePassword(data) { return this.request('post', '/auth/change-password', data); }
}

export const authService = new AuthService();
