# Frontend - Student Management System

React + Vite + TypeScript single-page application with role-based access, multiple themes, and responsive Material UI design.

---

## 🚀 Quick Start

### Prerequisites
- Node.js 16+

### Setup

```bash
# Install dependencies
npm install

# Start development server
npm run dev
# App available at http://localhost:5173

# Build for production
npm run build

# Preview production build
npm run preview
```

---

## 📁 Project Structure

```
src/
├── pages/              # Application pages
│   ├── Login.tsx
│   ├── Register.tsx
│   ├── Dashboard.tsx
│   ├── Profile.tsx
│   ├── UserManagement/
│   │   ├── UserList.tsx
│   │   └── UserForm.tsx
│   └── CourseManagement/
│       ├── CourseList.tsx
│       └── CourseForm.tsx
│
├── components/         # Reusable UI components
│   ├── Header.tsx
│   ├── Sidebar.tsx
│   ├── PageLayout.tsx
│   ├── PermissionGuard.tsx
│   ├── ConfirmationDialog.tsx
│   └── RoleBadge.tsx
│
├── services/           # API client
│   ├── api.ts         # Axios instance & interceptors
│   ├── authService.ts
│   ├── userService.ts
│   └── courseService.ts
│
├── contexts/           # React Context providers
│   ├── AuthContext.tsx    # Authentication state
│   ├── NotificationContext.tsx  # Toast notifications
│   └── ThemeContext.tsx    # Theme management
│
├── themes/             # Theme definitions
│   ├── light.ts
│   ├── dark.ts
│   ├── highContrast.ts
│   └── index.ts
│
├── types.ts            # TypeScript interfaces
├── App.tsx             # Router setup
└── main.tsx            # Entry point
```

---

## 🎨 Features

### Authentication
- ✅ User registration (students only)
- ✅ User login with email/password
- ✅ JWT token storage & persistence
- ✅ Logout confirmation dialog
- ✅ Protected routes with PermissionGuard
- ✅ Role-based access control

### User Management
- ✅ View users list (filtered by role)
- ✅ Create new users (admin & faculty)
- ✅ Edit user profiles
- ✅ Delete users
- ✅ Assign/unassign courses
- ✅ Role-based permissions (admin > faculty > student)

### Course Management
- ✅ View all courses
- ✅ Create courses (admin only)
- ✅ Edit course details
- ✅ View students in course
- ✅ Assign students to courses

### Dashboard
- ✅ Overview stats
- ✅ Quick action cards
- ✅ Role-based dashboard content
- ✅ User profile quick access

### Themes
- ✅ Light Theme (professional)
- ✅ Dark Theme (eye-friendly)
- ✅ High Contrast Theme (accessibility)
- ✅ Theme switcher in header
- ✅ Persistent theme selection (localStorage)

### Navigation
- ✅ Top navbar with branding
- ✅ Collapsible sidebar
- ✅ Role-based menu items
- ✅ Active route highlighting
- ✅ User profile display

### Notifications
- ✅ Toast notifications for success/error
- ✅ Auto-dismiss notifications
- ✅ Notification context provider
- ✅ Customizable messages

### Responsive Design
- ✅ Mobile-friendly layout
- ✅ Tablet optimization
- ✅ Desktop support
- ✅ Material UI components

---

## 🔐 Role-Based Access

### Student
- ✅ View own profile
- ✅ Edit own profile (name, age, password)
- ✅ View enrolled courses
- ✅ View students in same course
- ✅ ❌ Cannot access user/course management

### Faculty
- ✅ View own profile
- ✅ Edit own profile
- ✅ View all students
- ✅ Create new students
- ✅ Edit student details
- ✅ Assign/unassign courses
- ✅ View all courses
- ✅ ❌ Cannot edit faculty or admin users

### Admin
- ✅ Full access to all features
- ✅ Create/edit/delete any user
- ✅ Change user roles
- ✅ Manage all courses
- ✅ Full system administration

---

## 🔌 API Integration

### API Configuration
```typescript
// src/services/api.ts
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080';
```

### Authentication
- Token stored in `localStorage` as `authToken`
- Token sent in `Authorization: Bearer <token>` header
- Auto token refresh on expired token
- Automatic logout on 401 Unauthorized

### Error Handling
- Global error interceptor
- Automatic retry on network errors
- User-friendly error notifications
- Request/response logging

---

## 📦 Commands

```bash
# Development
npm run dev              # Start dev server

# Build
npm run build            # Production build
npm run preview          # Preview production build

# Code quality
npm run lint             # Run ESLint
npm run type-check       # TypeScript check
```

---

## 🎨 Theme System

### Using Theme in Components
```typescript
import { useTheme } from '../contexts/ThemeContext';

function MyComponent() {
  const { theme, themeName, setTheme } = useTheme();
  
  return (
    <div style={{ color: theme.colors.primary }}>
      Current: {themeName}
    </div>
  );
}
```

### Available Themes
- `light`: Professional light colors
- `dark`: Dark mode with reduced eye strain
- `highContrast`: High contrast for accessibility

---

## 📝 Tech Stack

| Tool | Version |
|------|---------|
| React | 18+ |
| TypeScript | Latest |
| Vite | 6.x |
| Material UI | 5.x |
| React Router | 6.x |
| Axios | Latest |

---

## 🚀 Environment Variables

Create a `.env.local` file:
```env
VITE_API_URL=http://localhost:8080
```

---

## 🐛 Troubleshooting

### API Connection Issues
- Ensure backend is running on `http://localhost:8080`
- Check `VITE_API_URL` environment variable
- Verify CORS is enabled on backend

### Theme Not Persisting
- Check browser localStorage is enabled
- Clear localStorage and reload

### Login Issues
- Ensure backend database is running
- Check user credentials in database
- Verify JWT token in browser storage

---

## 📚 Related Documentation

- **Backend Guide**: See [../backend/README.md](../backend/README.md)
- **Security Details**: See [../backend/Security_Features.md](../backend/Security_Features.md)

