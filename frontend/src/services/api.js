// services/api.js
import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:5000/api',
});

export const userAPI = {
  getUsers: () => API.get('/users'),
  createUser: (userData) => API.post('/users', userData),
};