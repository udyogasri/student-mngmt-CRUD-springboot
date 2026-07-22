/**
 * Centralized Axios client configured for the real backend API.
 */

import axios, { AxiosError } from 'axios';
import { API_BASE_URL, STORAGE_TOKEN_KEY, STORAGE_USER_KEY } from '../config/constants';

export const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem(STORAGE_TOKEN_KEY);
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    if (error.response) {
      const status = error.response.status;
      if (status === 401) {
        localStorage.removeItem(STORAGE_TOKEN_KEY);
        localStorage.removeItem(STORAGE_USER_KEY);
        window.location.href = '/#/login';
      }
      if (status === 403) {
        window.location.href = '/#/access-denied';
      }
    } else if (error.request) {
      return Promise.reject({
        message: 'Network error. Please check your connection and try again.',
      });
    }

    return Promise.reject(error);
  }
);
