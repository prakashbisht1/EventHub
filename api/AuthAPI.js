import { BaseAPI } from './BaseAPI.js';

export class AuthAPI extends BaseAPI {
    
  login(payload) {
    return this.post('/auth/login', payload);
  }

  getProfile() {
    return this.get('/auth/me');
  }
}