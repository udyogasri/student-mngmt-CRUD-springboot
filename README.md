# Student Management System

A full-stack application for managing students, courses, and user authentication. Built with a modern tech stack featuring a Spring Boot backend and a React frontend with an advanced theme system.

---

## 📁 Project Structure

```
student-mngmt-CRUD-springboot/
├── backend/                 # Spring Boot REST API
│   ├── src/
│   ├── pom.xml
│   ├── mvnw
│   └── README.md (see Backend section)
│
├── frontend/                # React + Vite + TypeScript
│   ├── src/
│   │   ├── components/
│   │   │   └── common/      # Reusable components
│   │   ├── context/         # React Context (Theme)
│   │   ├── hooks/           # Custom hooks (useTheme)
│   │   ├── pages/           # Page components
│   │   ├── styles/          # Global styles
│   │   ├── themes/          # Theme definitions
│   │   ├── types/           # TypeScript types
│   │   ├── utils/           # Utility functions
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── package.json
│   ├── vite.config.ts
│   ├── tsconfig.json
│   └── README.md (see Frontend section)
│
├── .gitignore               # Git ignore rules (both projects)
└── README.md               # This file
```

---

## 🎯 Overview

### Backend (Spring Boot)
A robust RESTful API for managing users, courses, and authentication.

**Tech Stack:**
- Java 17 + Spring Boot 4.1.0
- PostgreSQL Database
- Spring Data JPA / Hibernate
- MapStruct for DTO mapping
- Spring Security + JWT
- Swagger API Documentation
- SLF4J + Logback for logging
- Maven for build management

### Frontend (React + Vite)
A modern, responsive single-page application with role-based access, authentication flows, and a polished dashboard experience.

**Tech Stack:**
- React 18 + TypeScript
- Vite (ultra-fast build tool)
- Material UI components
- React Router with hash-based routing
- React Query for async data handling
- Context API for authentication, notifications, and theme management
- Responsive design with modern UI layouts

---

## 🚀 Quick Start

### Prerequisites

**For Backend:**
- Java 17 or higher
- Maven 3.6+
- PostgreSQL 12+

**For Frontend:**
- Node.js 16+ (with npm/yarn/pnpm)

### Setup Backend

1. Navigate to backend directory:
```bash
cd backend
```

2. Configure database in `src/main/resources/application.yml`:
```yaml
spring:
  datasource:
    url: jdbc:postgresql://localhost:5432/student_management
    username: postgres
    password: your_password
  jpa:
    hibernate:
      ddl-auto: update
```

3. Build and run:
```bash
# Build with Maven
./mvnw clean package

# Run the application
./mvnw spring-boot:run
```

The API will be available at `http://localhost:8080`

### Setup Frontend

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
# or
yarn install
# or
pnpm install
```

3. Start development server:
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

The frontend will be available at `http://localhost:5173`

---

## 📚 Backend Documentation

### Features
- **User Management** - Create, read, update, delete users
- **Course Management** - Manage courses and enrollments
- **Authentication** - JWT-based authentication
- **Authorization** - Role-based access control
- **API Documentation** - Swagger UI for API exploration

### Tech Stack Details

| Component | Technology | Version |
|-----------|-----------|---------|
| Framework | Spring Boot | 4.1.0 |
| Language | Java | 17 |
| Database | PostgreSQL | 12+ |
| ORM | Spring Data JPA | - |
| Mapping | MapStruct | 1.6.3 |
| Boilerplate | Lombok | 1.18.38 |
| Security | Spring Security + JWT | - |
| API Docs | Springdoc OpenAPI | - |
| Logging | SLF4J + Logback | - |
| Build | Maven | 3.6+ |

### Project Structure

```
backend/src/main/java/com/kmedtech/crud/
├── annotation/          # Custom annotations (@Audit, @LogExecution)
├── aspect/             # AOP aspects (logging, security, monitoring)
├── controller/         # REST controllers
├── dto/               # Data Transfer Objects + Mappers
├── exception/         # Custom exceptions & handlers
├── model/             # JPA entities
├── repository/        # Data access layer
├── security/          # Security configuration & JWT
├── service/           # Business logic
└── MySpringbootAppApplication.java
```

### Key Features

1. **Comprehensive Logging** - AOP-based logging of method execution and performance
2. **Security** - JWT authentication with refresh tokens
3. **API Documentation** - Auto-generated Swagger UI
4. **Exception Handling** - Centralized global exception handler
5. **Audit Logging** - Track changes with custom @Audit annotation

For detailed backend documentation, see [backend/README.md](backend/README.md)

### API Endpoints

- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout
- `GET /api/users` - Get all users
- `POST /api/users` - Create user
- `GET /api/users/{id}` - Get user by ID
- `PUT /api/users/{id}` - Update user
- `DELETE /api/users/{id}` - Delete user
- `GET /api/courses` - Get all courses
- `POST /api/courses` - Create course
- And more...

---

## 🎨 Frontend Documentation

### Features

1. **Multiple Themes**
   - Light Theme (professional light colors)
   - Dark Theme (eye-friendly dark mode)
   - High Contrast Theme (accessibility focused)
   - Theme switching persisted in localStorage

2. **Authentication Experience**
   - Clean login and registration screens (demo account presets removed)
   - Protected routes for authenticated users
   - Logout confirmation flow with optional dialog
   - Role-based access control for admin, faculty, and student users
   - Session persistence with localStorage

3. **Navigation & UI**
   - Top navbar with branding (non-navigating brand title)
   - Theme switcher in the header
   - Collapsible sidebar navigation with role-based menu items
   - Dedicated logout action at the bottom of sidebar (visible as icon in collapsed mode)
   - User profile display in navbar

4. **Dashboard & Management UI**
   - Dashboard overview with stats and quick actions
   - User management screens with create/edit/delete functionality
   - Course management screens
   - Student/course relationship views
   - Access denial handling for unauthorized users

5. **Responsive Design**
   - Mobile-first approach
   - Material UI components for polished interfaces
   - Flexible layouts for desktop and tablet/mobile screens

6. **Developer Experience**
   - TypeScript for type safety
   - Vite for fast local development
   - React Query for server state handling
   - ESLint configuration included

### Project Structure

```
frontend/src/
├── components/         # Shared UI components (header, sidebar, dialogs, guards)
│   ├── Header.tsx
│   ├── Sidebar.tsx
│   ├── PageLayout.tsx
│   └── PermissionGuard.tsx
├── contexts/           # React Context providers
│   ├── AuthContext.tsx
│   ├── NotificationContext.tsx
│   └── ThemeContext.tsx
├── pages/              # App pages
│   ├── Login.tsx
│   ├── Register.tsx
│   ├── Dashboard.tsx
│   └── UserManagement/, CourseManagement/
├── services/           # API service wrappers
├── themes/             # Theme definitions and theme setup
├── types.ts            # Shared frontend types
├── App.tsx             # Main application router setup
└── main.tsx            # Entry point
```

This structure reflects the current implementation, while the rest of the existing README content remains intact.

### Theme System

The theme system is centralized in `src/themes/` with a Context API provider:

```typescript
// Using the theme in any component
import { useTheme } from '@hooks/useTheme';

function MyComponent() {
  const { theme, themeName, setTheme } = useTheme();
  
  return (
    <div style={{ color: theme.colors.primary }}>
      Current theme: {themeName}
    </div>
  );
}
```

Themes include:
- **Colors** (primary, secondary, background, text, error, success, etc.)
- **Spacing** (xs, sm, md, lg, xl, xxl)
- **Typography** (font family, sizes, weights)
- **Shadows** (sm, md, lg, xl)
- **Border Radius** (sm, md, lg, full)

### Available CSS Variables

All theme properties are exposed as CSS variables:

```css
/* Colors */
--color-primary
--color-secondary
--color-background
--color-text
--color-error
--color-success
/* ... and more */

/* Spacing */
--spacing-xs through --spacing-xxl

/* Typography */
--font-family
--font-size-xs through --font-size-2xl
--font-weight-light, normal, semibold, bold
--line-height-tight, normal, relaxed

/* Shadows */
--shadow-sm through --shadow-xl

/* Border Radius */
--radius-sm, md, lg, full
```

### Common Components

#### Button
```typescript
<Button variant="primary" size="lg" onClick={handleClick}>
  Click Me
</Button>
```

Variants: `primary`, `secondary`, `danger`, `success`
Sizes: `sm`, `md`, `lg`

#### Card
```typescript
<Card elevation="lg">
  <CardHeader>Title</CardHeader>
  <CardBody>Content</CardBody>
  <CardFooter>Footer</CardFooter>
</Card>
```

Elevations: `sm`, `md`, `lg`

#### ThemeSwitcher
```typescript
<ThemeSwitcher />
```
Automatically renders all available themes in a dropdown.

For detailed frontend documentation, see [frontend/README.md](frontend/README.md)

---

## 🔌 Integration

### Frontend ↔ Backend Communication

The frontend is configured to proxy API requests to the backend:

```javascript
// Frontend code
const response = await fetch('/api/users');
const data = await response.json();
```

This is automatically routed to `http://localhost:8080/api/users` by Vite's proxy configuration.

**Configuration:**
- Frontend: `http://localhost:5173`
- Backend: `http://localhost:8080`
- API Proxy: `/api` → `http://localhost:8080`

---

## 📦 Scripts

### Backend

```bash
cd backend

# Clean build
./mvnw clean package

# Run development
./mvnw spring-boot:run

# Run tests
./mvnw test

# Check dependencies
./mvnw dependency:tree
```

### Frontend

```bash
cd frontend

# Install dependencies
npm install

# Development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linter
npm run lint

# Type checking
npm run type-check
```

---

## 🎓 Development Workflow

1. **Start Backend**
   ```bash
   cd backend
   ./mvnw spring-boot:run
   ```

2. **Start Frontend** (in another terminal)
   ```bash
   cd frontend
   npm run dev
   ```

3. **Access Application**
   - Frontend: http://localhost:5173
   - Backend API: http://localhost:8080
   - Swagger UI: http://localhost:8080/swagger-ui.html

4. **Make Changes**
   - Frontend changes hot-reload automatically with Vite
   - Backend changes require restart

---

## 🔐 Security

- **JWT Authentication** - Secure token-based auth
- **CORS Configuration** - Configured for frontend origin
- **Password Hashing** - Bcrypt password encoding
- **Role-Based Access Control** - Manage permissions

---

## 📝 Configuration Files

### Backend

- `backend/src/main/resources/application.yml` - Spring Boot configuration
- `backend/src/main/resources/logback-spring.xml` - Logging configuration
- `backend/pom.xml` - Maven dependencies and plugins

### Frontend

- `frontend/vite.config.ts` - Vite configuration
- `frontend/tsconfig.json` - TypeScript configuration
- `frontend/package.json` - Node dependencies and scripts
- `frontend/.eslintrc.cjs` - ESLint configuration

---

## 🐛 Troubleshooting

### Backend Port Already in Use
```bash
# Kill process on port 8080 (Windows)
netstat -ano | findstr :8080
taskkill /PID <PID> /F

# Or use different port in application.yml
server:
  port: 8081
```

### Frontend Port Already in Use
```bash
# Vite will use next available port automatically
# Or specify in vite.config.ts
server: {
  port: 3000
}
```

### Database Connection Issues
- Verify PostgreSQL is running
- Check credentials in `application.yml`
- Ensure database exists: `CREATE DATABASE student_management;`

### API Calls Failing
- Ensure backend is running on port 8080
- Check CORS configuration in backend
- Verify API endpoint paths

---

## 📚 Resources

- [Spring Boot Documentation](https://spring.io/projects/spring-boot)
- [React Documentation](https://react.dev)
- [Vite Documentation](https://vitejs.dev)
- [TypeScript Documentation](https://www.typescriptlang.org)
- [PostgreSQL Documentation](https://www.postgresql.org/docs)

---

## 🤝 Contributing

When contributing:

1. Backend:
   - Follow Spring Boot conventions
   - Use meaningful commit messages
   - Add tests for new features

2. Frontend:
   - Use TypeScript for type safety
   - Create reusable components
   - Use CSS Variables for theming
   - Test with all themes

---

## 📄 License

This project is part of the Student Management System.

---

## 👥 Support

For issues or questions:
1. Check the backend/README.md for backend-specific help
2. Check the frontend/README.md for frontend-specific help
3. Review the code structure above
4. Check application logs for errors
├── security/
│   ├── CustomUserDetailsService.java
│   ├── JwtAuthenticationEntryPoint.java
│   ├── JwtAuthenticationFilter.java
│   ├── JwtService.java
│   └── SecurityConfig.java
├── exception/
│   └── GlobalExceptionHandler.java
└── MySpringbootAppApplication.java

src/main/resources/
├── application.yml
└── logback-spring.xml
```

---

## Database Configuration

Update `src/main/resources/application.yml` with your credentials:

```yaml
spring:
  datasource:
    url: jdbc:postgresql://localhost:5432/student_mngmt
    driver-class-name: org.postgresql.Driver
    username: your_username
    password: your_password
  jpa:
    database-platform: org.hibernate.dialect.PostgreSQLDialect
    hibernate:
      ddl-auto: update
    show-sql: true
```

> To use MySQL instead, comment out the PostgreSQL config and uncomment the MySQL section in `application.yml`, then swap the driver dependency in `pom.xml`.

---

## Running the App

**Windows:**
```bash
.\mvnw.cmd spring-boot:run
```

**Mac / Linux:**
```bash
./mvnw spring-boot:run
```

The server starts at `http://localhost:8080`.

---

## API Documentation

Swagger UI is available at:

`http://localhost:8080/swagger-ui/index.html`

OpenAPI JSON is available at:

`http://localhost:8080/v3/api-docs`

---

## Data Model

### User
| Field | Type | Validation | Notes |
|-------|------|-----------|-------|
| id | Long | — | PK, auto-generated |
| firstName | String | optional | not required for auth requests |
| lastName | String | optional | not required for auth requests |
| email | String | required, valid email format | not null, unique |
| password | String | required for auth | stored as BCrypt hash |
| age | Integer | optional | if provided, must be between 1 and 120 |
| enabled | Boolean | — | account enabled flag |
| role | Role | — | assigned on registration |
| courseIds | Set<Long> | — | optional enrollment IDs |

### Role
| Field | Type | Notes |
|------|------|-------|
| id | Long | PK, auto-generated |
| roleName | String | `student`, `faculty`, `admin` |

### Course
| Field | Type | Validation | Constraints |
|-------|------|-----------|------------|
| id | Long | — | PK, auto-generated |
| name | String | required, 2–100 chars | not null, unique |
| description | String | max 500 chars | optional |

### Relationship
A **User** can enroll in many **Courses**, and a **Course** can have many **Users** — managed via a `user_courses` join table.

---

## API Reference

Base URL: `http://localhost:8080`

## Role-based Access
- `student`: can register, login, read course listings, read and update only their own profile, and view their enrolled courses.
- `faculty`: can manage students, manage courses, and read/update their own profile only. Faculty cannot manage admin or other faculty.
- `admin`: can manage students, manage faculty, manage courses, and manage their own profile.
- Public access: `/api/auth/register` and `/api/auth/login`.

### Auth
| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| POST | `/api/auth/register` | Register a new student with full user payload | Public |
| POST | `/api/auth/login` | Authenticate and receive a JWT token | Public |

### Courses
| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| GET | `/api/courses` | Get all courses | Authenticated |
| GET | `/api/courses/{id}` | Get course by ID | Authenticated |
| POST | `/api/courses` | Create a new course | Admin/Faculty |
| PUT | `/api/courses/{id}` | Update a course | Admin/Faculty |
| DELETE | `/api/courses/{id}` | Delete a course | Admin/Faculty |
| GET | `/api/courses/{id}/students` | Get all users enrolled in a course | Admin/Faculty |

### Users
| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| GET | `/api/users` | Get all users | Admin only for all users; Faculty can see students only |
| GET | `/api/users/{id}` | Get user by ID | Owner or Admin; Faculty only for student records and own profile |
| GET | `/api/users/with-courses` | Get all users with full course details | Admin only for all users; Faculty only for students and own profile |
| POST | `/api/users` | Create a new user | Admin can create students/faculty; Faculty can create students only |
| PUT | `/api/users/{id}` | Update a user | Owner or Admin; Faculty only for students and own profile |
| DELETE | `/api/users/{id}` | Delete a user | Admin only for all users; Faculty only for students |
| GET | `/api/users/{id}/courses` | Get all courses a user is enrolled in | Owner or Admin; Faculty only for students and own profile |

---

## Request & Response Examples

### Register a User
`POST /api/auth/register`
```json
{
  "firstName": "Alice",
  "lastName": "Johnson",
  "email": "alice.johnson@example.com",
  "password": "SecurePass123!",
  "age": 20,
  "courseIds": [1, 2],
  "roleName": "student"
}
```
Response `201 Created`:
```json
{
  "id": 1,
  "firstName": "Alice",
  "lastName": "Johnson",
  "email": "alice.johnson@example.com",
  "age": 20,
  "courseIds": [1, 2],
  "roleName": "student"
}
```

> Note: `roleName` is case-sensitive and must be one of `student`, `faculty`, or `admin` for creation. Registration currently only supports `student` and defaults to `student` when omitted.

### Authenticate a User
`POST /api/auth/login`
```json
{
  "email": "alice.johnson@example.com",
  "password": "SecurePass123!"
}
```
Response `200 OK`:
```json
{
  "accessToken": "<jwt-token>",
  "tokenType": "Bearer",
  "email": "alice.johnson@example.com",
  "role": "student"
}
```

### Create a Course
`POST /api/courses`
```json
{
  "name": "Computer Science 101",
  "description": "Fundamentals of programming and algorithms"
}
```
Response `201 Created`:
```json
{
  "id": 1,
  "name": "Computer Science 101",
  "description": "Fundamentals of programming and algorithms",
  "userIds": []
}
```

### Create a User
`POST /api/users`
```json
{
  "firstName": "Alice",
  "lastName": "Johnson",
  "email": "alice.johnson@example.com",
  "password": "SecurePass123!",
  "age": 20,
  "courseIds": [1, 2]
}
```
Response `201 Created`:
```json
{
  "id": 1,
  "firstName": "Alice",
  "lastName": "Johnson",
  "email": "alice.johnson@example.com",
  "age": 20,
  "courseIds": [1, 2]
}
```

### Admin-created User
`POST /api/users`
```json
{
  "firstName": "Bob",
  "lastName": "Smith",
  "email": "bob.smith@example.com",
  "password": "AdminCreatedPass123!",
  "age": 30,
  "courseIds": [1, 3]
}
```
Response `201 Created`:
```json
{
  "id": 2,
  "firstName": "Bob",
  "lastName": "Smith",
  "email": "bob.smith@example.com",
  "age": 30,
  "courseIds": [1, 3]
}
```

### Update a User
`PUT /api/users/1`
```json
{
  "firstName": "Alice",
  "lastName": "Johnson",
  "email": "alice.johnson@example.com",
  "age": 21,
  "courseIds": [1, 2, 3]
}
```

### Get All Users with Full Course Details
`GET /api/users/with-courses`
```json
[
  {
    "id": 1,
    "firstName": "Alice",
    "lastName": "Johnson",
    "email": "alice.johnson@example.com",
    "age": 20,
    "courses": [
      {
        "id": 1,
        "name": "Computer Science 101",
        "description": "Fundamentals of programming and algorithms",
        "userIds": [1]
      }
    ]
  }
]
```

### Get Users Enrolled in a Course
`GET /api/courses/1/students`
```json
[
  {
    "id": 1,
    "firstName": "Alice",
    "lastName": "Johnson",
    "email": "alice.johnson@example.com",
    "age": 20,
    "courseIds": [1, 2]
  }
]
```

---

## Validation

Validation is enforced on `POST` and `PUT` requests using Bean Validation (`@Valid`).

### User
| Field | Rule |
|-------|------|
| firstName | Optional |
| lastName | Optional |
| email | Required, must be valid email format |
| age | Optional, if provided must be between 1 and 120 |

### Auth Request
| Field | Rule |
|-------|------|
| email | Required, must be valid email format |
| password | Required |

---

## Notes

- Swagger UI is available after startup at `/swagger-ui/index.html`.
- OpenAPI JSON is available at `/v3/api-docs`.
- JWT tokens are expected in the `Authorization: Bearer <token>` header.
- The default registration role is `student`.

---

## Sample Data

Create in order — courses first, then users.

**Step 1 — Courses** `POST /api/courses`
```json
{ "name": "Mathematics 101", "description": "Introduction to calculus and algebra" }
{ "name": "Computer Science 101", "description": "Fundamentals of programming and algorithms" }
{ "name": "Physics 101", "description": "Mechanics, thermodynamics, and waves" }
{ "name": "English Literature", "description": "Analysis of classic and contemporary literary works" }
{ "name": "Data Structures", "description": "Arrays, linked lists, trees, graphs and algorithm complexity" }
```

**Step 2 — Users** `POST /api/users` (assuming courses got IDs 1–5)
```json
{ "firstName": "Alice", "lastName": "Johnson", "email": "alice.johnson@example.com", "age": 20, "courseIds": [1, 2] }
{ "firstName": "Bob", "lastName": "Smith", "email": "bob.smith@example.com", "age": 22, "courseIds": [2, 3] }
{ "firstName": "Clara", "lastName": "Davis", "email": "clara.davis@example.com", "age": 19, "courseIds": [1, 3] }
```
