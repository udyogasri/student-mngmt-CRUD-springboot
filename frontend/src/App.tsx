/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

// Context Providers
import { ThemeContextProvider } from './contexts/ThemeContext';
import { AuthProvider } from './contexts/AuthContext';
import { NotificationProvider } from './contexts/NotificationContext';

// Guards
import { ProtectedRoute } from './components/PermissionGuard';

// Layout
import { PageLayout } from './components/PageLayout';

// Public Pages
import { Landing } from './pages/Landing';
import { Login } from './pages/Login';
import { Register } from './pages/Register';

// Authenticated Pages
import { Dashboard } from './pages/Dashboard';
import { Profile } from './pages/Profile';
import { UserList } from './pages/UserManagement/UserList';
import { UserForm } from './pages/UserManagement/UserForm';
import { CourseList } from './pages/CourseManagement/CourseList';
import { CourseForm } from './pages/CourseManagement/CourseForm';
import { CourseStudents } from './pages/CourseManagement/CourseStudents';
import { MyCourses } from './pages/CourseManagement/MyCourses';
import { AccessDenied } from './pages/AccessDenied';
import { NotFound } from './pages/NotFound';

// Setup TanStack Query client
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
});

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeContextProvider>
        <NotificationProvider>
          <AuthProvider>
            <Router>
              <Routes>
                {/* Public Access Routes */}
                <Route path="/" element={<Landing />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />

                {/* Secured Authenticated Pages (Admins, Faculty, Students) */}
                <Route
                  path="/dashboard"
                  element={
                    <ProtectedRoute>
                      <PageLayout>
                        <Dashboard />
                      </PageLayout>
                    </ProtectedRoute>
                  }
                />

                <Route
                  path="/profile"
                  element={
                    <ProtectedRoute>
                      <PageLayout>
                        <Profile />
                      </PageLayout>
                    </ProtectedRoute>
                  }
                />

                {/* Student specific route */}
                <Route
                  path="/my-courses"
                  element={
                    <ProtectedRoute allowedRoles={['student']}>
                      <PageLayout>
                        <MyCourses />
                      </PageLayout>
                    </ProtectedRoute>
                  }
                />

                {/* Shared Courses & Rosters Route */}
                <Route
                  path="/courses/:id/students"
                  element={
                    <ProtectedRoute allowedRoles={['admin', 'faculty', 'student']}>
                      <PageLayout>
                        <CourseStudents />
                      </PageLayout>
                    </ProtectedRoute>
                  }
                />

                {/* Faculty & Admin course CRUD */}
                <Route
                  path="/courses"
                  element={
                    <ProtectedRoute allowedRoles={['admin', 'faculty']}>
                      <PageLayout>
                        <CourseList />
                      </PageLayout>
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/courses/create"
                  element={
                    <ProtectedRoute allowedRoles={['admin', 'faculty']}>
                      <PageLayout>
                        <CourseForm />
                      </PageLayout>
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/courses/:id/edit"
                  element={
                    <ProtectedRoute allowedRoles={['admin', 'faculty']}>
                      <PageLayout>
                        <CourseForm />
                      </PageLayout>
                    </ProtectedRoute>
                  }
                />

                {/* Admin & Faculty user CRUD (faculty can manage students; admin has full access) */}
                <Route
                  path="/users"
                  element={
                    <ProtectedRoute allowedRoles={['admin', 'faculty']}>
                      <PageLayout>
                        <UserList />
                      </PageLayout>
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/users/create"
                  element={
                    <ProtectedRoute allowedRoles={['admin', 'faculty']}>
                      <PageLayout>
                        <UserForm />
                      </PageLayout>
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/users/:id/edit"
                  element={
                    <ProtectedRoute allowedRoles={['admin', 'faculty']}>
                      <PageLayout>
                        <UserForm />
                      </PageLayout>
                    </ProtectedRoute>
                  }
                />

                {/* Error handling redirect states */}
                <Route
                  path="/access-denied"
                  element={
                    <ProtectedRoute>
                      <PageLayout>
                        <AccessDenied />
                      </PageLayout>
                    </ProtectedRoute>
                  }
                />

                {/* Catch all fallback routes */}
                <Route
                  path="*"
                  element={
                    <PageLayout>
                      <NotFound />
                    </PageLayout>
                  }
                />
              </Routes>
            </Router>
          </AuthProvider>
        </NotificationProvider>
      </ThemeContextProvider>
    </QueryClientProvider>
  );
}
