import { AuthAPI } from './AuthAPI.js';

export class EventAPI extends AuthAPI {
    
  createEvent(payload) {
    return this.post('/events', payload);
  
}}