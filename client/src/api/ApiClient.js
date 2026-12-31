import axios from 'axios';

// Base class: shared HTTP setup and error handling for every service
export class ApiClient {
  #http = axios.create({ baseURL: '/api' });

  async request(method, url, data) {
    try {
      const response = await this.#http({ method, url, data });
      return response.data;
    } catch (error) {
      const body = error.response?.data;
      const details = body?.details?.map((d) => d.message).join('. ');
      throw new Error(details || body?.message || 'Cannot reach the server', { cause: error });
    }
  }
}
