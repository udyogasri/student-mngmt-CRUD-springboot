/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { api } from './apiClient';

// Backend contract: POST /api/auth/login expects { email, password }
// and returns { token, tokenType, user }
export const authService = {
  login: async (emailOrUsername: string, password: string) => {
    const payload = { email: emailOrUsername, password };
    const response = await api.post('/api/auth/login', payload);
    return response.data; // { token, tokenType, user }
  },

  register: async (userData: any) => {
    // userData should follow backend UserDTO shape (firstName, lastName, email, password, age, roleName)
    const response = await api.post('/api/auth/register', userData);
    return response.data; // { token, tokenType, user }
  },
};
