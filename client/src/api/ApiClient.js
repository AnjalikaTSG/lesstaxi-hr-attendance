import axios from 'axios';

// Base class: shared HTTP setup and error handling for every service
export class ApiClient {
  #http = axios.create({ baseURL: '/api' });

  async request(method, url, data) {
    try {
      const response = await this.#http({ method, url, data });
      return response.data;
    } catch (error) {
      // Tell the app when the session has ended
      if (error.response?.status === 401) window.dispatchEvent(new Event('session-expired'));
      const body = error.response?.data;
      const failure = new Error(body?.message || 'Cannot reach the server', { cause: error });
      failure.fields = Object.fromEntries((body?.details ?? []).map((d) => [d.field, d.message]));
      throw failure;
    }
  }
}
