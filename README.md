# Student Management CRUD — Spring Boot

A RESTful API for managing students and courses with a many-to-many relationship. Built with Spring Boot 4.1.0, PostgreSQL, Spring Data JPA, MapStruct, and Lombok.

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
| Logging | SLF4J + Logback |
| Build | Maven |

---

## Project Structure

```
src/main/java/com/kmedtech/crud/
├── controller/
│   ├── StudentController.java
│   └── CourseController.java
├── service/
│   ├── StudentService.java
│   └── CourseService.java
├── dto/
│   ├── StudentDTO.java
│   ├── StudentWithCoursesDTO.java
│   ├── StudentMapper.java
│   ├── CourseDTO.java
│   └── CourseMapper.java
├── model/
│   ├── Student.java
│   └── Course.java
├── repository/
│   ├── StudentRepository.java
│   └── CourseRepository.java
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

## Data Model

### Student
| Field | Type | Validation | Constraints |
|-------|------|-----------|------------|
| id | Long | — | PK, auto-generated |
| firstName | String | required | not null |
| lastName | String | required | not null |
| email | String | required, valid email format | not null, unique |
| age | Integer | required, 1–120 | not null |
| courseIds | Set\<Long\> | — | optional |

### Course
| Field | Type | Validation | Constraints |
|-------|------|-----------|------------|
| id | Long | — | PK, auto-generated |
| name | String | required, 2–100 chars | not null, unique |
| description | String | max 500 chars | optional |

### Relationship
A **Student** can enroll in many **Courses**, and a **Course** can have many **Students** — managed via a `student_courses` join table.

---

## API Reference

Base URL: `http://localhost:8080`

### Courses

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/courses` | Get all courses |
| GET | `/api/courses/{id}` | Get course by ID |
| POST | `/api/courses` | Create a new course |
| PUT | `/api/courses/{id}` | Update a course |
| DELETE | `/api/courses/{id}` | Delete a course |
| GET | `/api/courses/{id}/students` | Get all students enrolled in a course |

### Students

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/students` | Get all students |
| GET | `/api/students/{id}` | Get student by ID |
| GET | `/api/students/with-courses` | Get all students with full course details |
| POST | `/api/students` | Create a new student |
| PUT | `/api/students/{id}` | Update a student |
| DELETE | `/api/students/{id}` | Delete a student |
| GET | `/api/students/{id}/courses` | Get all courses a student is enrolled in |

---

## Request & Response Examples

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
  "studentIds": []
}
```

### Update a Course
`PUT /api/courses/1`
```json
{
  "name": "Computer Science 201",
  "description": "Advanced data structures and algorithm design"
}
```

### Create a Student
`POST /api/students`
```json
{
  "firstName": "Alice",
  "lastName": "Johnson",
  "email": "alice.johnson@example.com",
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

### Update a Student
`PUT /api/students/1`
```json
{
  "firstName": "Alice",
  "lastName": "Johnson",
  "email": "alice.johnson@example.com",
  "age": 21,
  "courseIds": [1, 2, 3]
}
```

### Get All Students with Full Course Details
`GET /api/students/with-courses`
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
        "studentIds": [1]
      }
    ]
  }
]
```

### Get Students Enrolled in a Course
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

### Student
| Field | Rule |
|-------|------|
| firstName | Required, not blank |
| lastName | Required, not blank |
| email | Required, must be valid email format |
| age | Required, must be between 1 and 120 |

### Course
| Field | Rule |
|-------|------|
| name | Required, 2–100 characters |
| description | Optional, max 500 characters |

Validation failure response `400 Bad Request`:
```json
{
  "timestamp": "2026-07-14T12:00:00",
  "status": 400,
  "error": "Bad Request",
  "message": "Validation failed",
  "path": "/api/students",
  "errors": [
    "email: Email must be a valid email address",
    "age: Age is required"
  ]
}
```

---

## Error Handling

All errors are handled by `GlobalExceptionHandler` and return a consistent JSON structure.

| Status | Trigger |
|--------|---------|
| `200 OK` | Request succeeded |
| `201 Created` | Resource created successfully |
| `204 No Content` | Delete succeeded |
| `400 Bad Request` | Validation failure, duplicate email, duplicate course name, malformed JSON |
| `404 Not Found` | Student or course not found, invalid endpoint |
| `500 Internal Server Error` | Unexpected exception |

Error response structure:
```json
{
  "timestamp": "2026-07-14T12:00:00",
  "status": 404,
  "error": "Not Found",
  "message": "Student not found with id: 99",
  "path": "/api/students/99"
}
```

---

## Logging

Logs are written to both the console and `logs/app.log` via Logback (`logback-spring.xml`).

| Level | When |
|-------|------|
| `INFO` | Successful operations — method, path, ID, what changed |
| `WARN` | Client errors — validation failures, not found, bad requests |
| `ERROR` | Unexpected exceptions with full stack trace |

The log file rolls daily and at 10MB. Archives are kept for 30 days, capped at 200MB total. The `logs/` folder is excluded from version control.

Sample log entries:
```
INFO  - POST /api/students - created id=1 email=alice.johnson@example.com
INFO  - PUT /api/students/1 - age: 20 -> 21, courseIds: [1] -> [1, 2, 3]
INFO  - DELETE /api/courses/2 - course removed
WARN  - POST /api/students - validation failed: [email: Email must be a valid email address]
WARN  - GET /api/students/99 - not found: Student not found with id: 99
```

---

## Sample Data

Create in order — courses first, then students.

**Step 1 — Courses** `POST /api/courses`
```json
{ "name": "Mathematics 101", "description": "Introduction to calculus and algebra" }
{ "name": "Computer Science 101", "description": "Fundamentals of programming and algorithms" }
{ "name": "Physics 101", "description": "Mechanics, thermodynamics, and waves" }
{ "name": "English Literature", "description": "Analysis of classic and contemporary literary works" }
{ "name": "Data Structures", "description": "Arrays, linked lists, trees, graphs and algorithm complexity" }
```

**Step 2 — Students** `POST /api/students` (assuming courses got IDs 1–5)
```json
{ "firstName": "Alice", "lastName": "Johnson", "email": "alice.johnson@example.com", "age": 20, "courseIds": [1, 2] }
{ "firstName": "Bob", "lastName": "Smith", "email": "bob.smith@example.com", "age": 22, "courseIds": [2, 3] }
{ "firstName": "Clara", "lastName": "Davis", "email": "clara.davis@example.com", "age": 19, "courseIds": [1, 3] }
```
