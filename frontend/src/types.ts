/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type UserRole = 'admin' | 'faculty' | 'student';

// Backend UserDTO shape (single source of truth)
export interface UserDTO {
  id?: string;
  firstName: string;
  lastName: string;
  email: string;
  password?: string; // only used on create/register
  age?: number;
  courseIds?: string[]; // enrolled course ids
  roleName?: UserRole; // 'admin' | 'faculty' | 'student'
}

// Backend CourseDTO shape
export interface CourseDTO {
  id?: string;
  name: string;
  description?: string;
  userIds?: string[]; // users associated with the course (faculty + students)
}

// Auth response shapes
export interface AuthUserResponse {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  age?: number;
  roleName: UserRole;
}

export interface AuthResponse {
  token: string;
  tokenType: string;
  user: AuthUserResponse;
}

export type AppThemeType = 'light' | 'dark' | 'blue' | 'green' | 'purple';

export interface AuthState {
  isAuthenticated: boolean;
  user: AuthUserResponse | null;
  token: string | null;
  loading: boolean;
}

export interface Notification {
  id: string;
  message: string;
  type: 'success' | 'error' | 'info' | 'warning';
  createdAt: string;
}
