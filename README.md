# User Management CRUD — Spring Boot

A RESTful API for managing users and courses with a many-to-many relationship. Built with Spring Boot 4.1.0, PostgreSQL, Spring Data JPA, MapStruct, Lombok, Spring Security, JWT, and Swagger.

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Spring Boot 4.1.0 |
| Language | Java 17 |
| Database | PostgreSQL |
| ORM | Spring Data JPA / Hibernate |
| Mapping | MapStruct 1.6.3 |
| Boilerplate | Lombok 1.18.38 |
| Security | Spring Security + JWT |
| API Docs | Springdoc OpenAPI / Swagger |
| Logging | SLF4J + Logback |
| Build | Maven |

---

## Project Structure

```
src/main/java/com/kmedtech/crud/
├── controller/
│   ├── AuthController.java
│   ├── CourseController.java
│   └── UserController.java
├── service/
│   ├── CourseService.java
│   └── UserService.java
├── dto/
│   ├── AuthRequest.java
│   ├── AuthResponse.java
│   ├── CourseDTO.java
│   ├── UserDTO.java
│   ├── UserWithCoursesDTO.java
│   ├── UserMapper.java
│   └── CourseMapper.java
├── model/
│   ├── Course.java
│   ├── Role.java
│   └── User.java
├── repository/
│   ├── CourseRepository.java
│   ├── RoleRepository.java
│   └── UserRepository.java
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
