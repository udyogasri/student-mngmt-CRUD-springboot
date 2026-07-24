/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { api } from './apiClient';
import { UserDTO } from '../types';

export const userService = {
  getAllUsers: async (): Promise<UserDTO[]> => {
    const response = await api.get('/api/users');
    return response.data || [];
  },

  getUserById: async (id: string): Promise<UserDTO> => {
    const response = await api.get(`/api/users/${id}`);
    return response.data;
  },

  createUser: async (user: Partial<UserDTO>): Promise<UserDTO> => {
    const payload: Partial<UserDTO> = {
      firstName: user.firstName || '',
      lastName: user.lastName || '',
      email: user.email,
      age: user.age,
      roleName: user.roleName || 'student',
      courseIds: user.courseIds || [],
      password: user.password,
    };
    const response = await api.post('/api/users', payload);
    return response.data;
  },

  updateUser: async (id: string, user: Partial<UserDTO>): Promise<UserDTO> => {
    const payload: Partial<UserDTO> = {
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      age: user.age,
      roleName: user.roleName || 'student',
      courseIds: user.courseIds,
      password: user.password,
    };
    const response = await api.put(`/api/users/${id}`, payload);
    return response.data;
  },

  deleteUser: async (id: string): Promise<void> => {
    await api.delete(`/api/users/${id}`);
  },
};
