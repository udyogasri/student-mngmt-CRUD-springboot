/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { api } from './apiClient';
import { CourseDTO, UserDTO } from '../types';

export const courseService = {
  getAllCourses: async (): Promise<CourseDTO[]> => {
    const response = await api.get('/api/courses');
    return response.data || [];
  },

  getCourseById: async (id: string): Promise<CourseDTO> => {
    const response = await api.get(`/api/courses/${id}`);
    return response.data;
  },

  getUsersForCourse: async (id: string): Promise<UserDTO[]> => {
    const response = await api.get(`/api/courses/${id}/students`);
    return response.data || [];
  },

  createCourse: async (course: Partial<CourseDTO>): Promise<CourseDTO> => {
    const payload: Partial<CourseDTO> = {
      name: course.name || '',
      description: course.description,
      userIds: course.userIds || [],
    };
    const response = await api.post('/api/courses', payload);
    return response.data;
  },

  updateCourse: async (id: string, course: Partial<CourseDTO>): Promise<CourseDTO> => {
    const payload: Partial<CourseDTO> = {
      name: course.name,
      description: course.description,
      userIds: course.userIds,
    };
    const response = await api.put(`/api/courses/${id}`, payload);
    return response.data;
  },

  deleteCourse: async (id: string): Promise<void> => {
    await api.delete(`/api/courses/${id}`);
  },
};
