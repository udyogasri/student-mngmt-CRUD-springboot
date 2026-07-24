# Backend - Student Management System

Spring Boot REST API for user and course management with JWT authentication.

---

## 🚀 Quick Start

### Prerequisites
- Java 17+
- Maven 3.6+
- PostgreSQL 12+

### Setup

1. **Configure Database**
```yaml
# src/main/resources/application.yml
spring:
  datasource:
    url: jdbc:postgresql://localhost:5432/student_management
    username: postgres
    password: your_password
  jpa:
    hibernate:
      ddl-auto: update
```

2. **Run**
```bash
./mvnw spring-boot:run
# API available at http://localhost:8080
# Swagger UI at http://localhost:8080/swagger-ui/
```

---

## 📁 Project Structure

```
src/main/java/com/kmedtech/crud/
├── controller/       # REST endpoints
├── service/         # Business logic & permissions
├── model/           # JPA entities (User, Course, Role)
├── repository/      # Database access (UserRepository, CourseRepository)
├── security/        # JWT authentication & authorization
├── aspect/          # AOP logging & audit trails
├── annotation/      # Custom annotations (@Audit, @LogExecution)
├── dto/            # Data Transfer Objects & mappers
├── exception/      # Error handling
└── MySpringbootAppApplication.java
```

---

## 🔐 Authentication & Authorization

### How It Works
1. User logs in with email & password → receives JWT token
2. Token stored in localStorage (frontend)
3. Token sent with every API request in `Authorization: Bearer <token>` header
4. Backend validates token and extracts user role
5. Role-based access control enforced at service layer

### User Roles
- **Student**: Can register, login, view own profile, view enrolled courses
- **Faculty**: Can manage students (create, edit, delete), view own profile
- **Admin**: Full system access to all users and courses

---

## 📚 Key Features

### Authentication
- ✅ JWT-based stateless authentication
- ✅ Password hashing with BCrypt
- ✅ Token expiration & validation
- ✅ Public endpoints: `/api/auth/login`, `/api/auth/register`

### Authorization
- ✅ Role-based access control (RBAC)
- ✅ Service-layer permission checks
- ✅ Faculty can only manage students
- ✅ Admin has full access

### Management
- ✅ User CRUD operations
- ✅ Course management
- ✅ User-Course assignments
- ✅ Role management

### Logging & Monitoring
- ✅ AOP-based method execution logging
- ✅ Audit trail for user changes (@Audit annotation)
- ✅ Exception tracking & logging
- ✅ Request/Response logging

### Documentation
- ✅ Auto-generated Swagger UI
- ✅ API documentation at `/swagger-ui/`

---

## 🔌 API Endpoints

### Authentication
```
POST   /api/auth/register     Register new student
POST   /api/auth/login        Login (returns JWT token)
POST   /api/auth/logout       Logout
```

### Users
```
GET    /api/users             Get all users (filtered by role)
POST   /api/users             Create new user
GET    /api/users/{id}        Get user by ID
PUT    /api/users/{id}        Update user
DELETE /api/users/{id}        Delete user
```

### Courses
```
GET    /api/courses           Get all courses
POST   /api/courses           Create course
GET    /api/courses/{id}      Get course by ID
PUT    /api/courses/{id}      Update course
DELETE /api/courses/{id}      Delete course
GET    /api/courses/{id}/students  Get students in course
```

---

## 📊 Permission Rules

### Student
- ✅ Register as student
- ✅ Login
- ✅ View own profile
- ✅ Edit own profile (name, age, password)
- ✅ View enrolled courses
- ✅ ❌ Cannot create/edit/delete users or courses

### Faculty
- ✅ Login
- ✅ View own profile
- ✅ Edit own profile
- ✅ View all students
- ✅ Create new students
- ✅ Edit student details
- ✅ Assign/unassign courses to students
- ✅ ❌ Cannot create faculty or admin users
- ✅ ❌ Cannot edit other faculty or admin

### Admin
- ✅ Full access to all operations
- ✅ Create/edit/delete users (any role)
- ✅ Manage courses
- ✅ View audit logs

---

## 🛠️ Common Commands

```bash
# Build
./mvnw clean package

# Run
./mvnw spring-boot:run

# Run tests
./mvnw test

# Run specific test
./mvnw -Dtest=UserServiceTest test

# Run with debug
./mvnw -Ddebug=true spring-boot:run
```

---

## 📝 Tech Stack

| Component | Technology | Version |
|-----------|-----------|---------|
| Framework | Spring Boot | 4.1.0 |
| Language | Java | 17 |
| Database | PostgreSQL | 12+ |
| ORM | Spring Data JPA | - |
| Security | JWT + Spring Security | - |
| Mapping | MapStruct | 1.6.3 |
| Logging | SLF4J + Logback | - |
| API Docs | Springdoc OpenAPI | - |
| Build | Maven | 3.6+ |

---

## 🔒 Security Configuration

- **CSRF Disabled** for API endpoints
- **CORS** enabled for frontend origin
- **Stateless Sessions** (no cookies)
- **Password Encoding** with BCryptPasswordEncoder
- **JWT Expiration** configurable in `application.yml`
- **Method-level Security** with `@PreAuthorize` annotations

---

## 📖 For Detailed Security Info

See [Security_Features.md](Security_Features.md) for in-depth security implementation details and code examples.
