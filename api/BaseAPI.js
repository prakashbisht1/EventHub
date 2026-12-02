import { API_URL } from '../config/apiConfig.js';

export class BaseAPI {
  constructor(request) {
    this.request = request;
    this.token = null;
  }

  setToken(token) {
    this.token = token;
  }

  getHeaders() {
    return this.token ? { Authorization: `Bearer ${this.token}` } : {};
  }

  get(endpoint) {
    return this.request.get(`${API_URL}${endpoint}`, {
      headers: this.getHeaders()
    });
  }

  post(endpoint, payload) {
    return this.request.post(`${API_URL}${endpoint}`, {
      data: payload,
      headers: this.getHeaders()
    });
  }
}