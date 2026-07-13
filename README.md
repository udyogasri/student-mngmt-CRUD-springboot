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
└── MySpringbootAppApplication.java
```

---

## Database Configuration

The app connects to a PostgreSQL database. Update `src/main/resources/application.yml` with your credentials:

```yaml
spring:
  datasource:
    url: jdbc:postgresql://localhost:5432/student_mngmt
    username: your_username
    password: your_password
  jpa:
    hibernate:
      ddl-auto: update   # creates/updates tables automatically
    show-sql: true
```

> To use MySQL instead, comment out the PostgreSQL config and uncomment the MySQL section in `application.yml`, then swap the driver dependency in `pom.xml`.

---

## Running the App

```bash
./mvnw spring-boot:run
```

The server starts at `http://localhost:8080`.

---

## Data Model

### Student
| Field | Type | Constraints |
|-------|------|------------|
| id | Long | PK, auto-generated |
| firstName | String | not null |
| lastName | String | not null |
| email | String | not null, unique |
| age | Integer | |

### Course
| Field | Type | Constraints |
|-------|------|------------|
| id | Long | PK, auto-generated |
| name | String | not null, unique |
| description | String | |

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

## Error Handling

The API returns standard HTTP status codes:

| Status | Meaning |
|--------|---------|
| `200 OK` | Request succeeded |
| `201 Created` | Resource created successfully |
| `204 No Content` | Delete succeeded |
| `400 Bad Request` | Duplicate email or course name |
| `404 Not Found` | Student or course not found |

---

## Sample Data

Create these in order — courses first, then students.

**Courses:**
```json
{ "name": "Mathematics 101", "description": "Introduction to calculus and algebra" }
{ "name": "Computer Science 101", "description": "Fundamentals of programming and algorithms" }
{ "name": "Physics 101", "description": "Mechanics, thermodynamics, and waves" }
```

**Students** (assuming courses got IDs 1, 2, 3):
```json
{ "firstName": "Alice", "lastName": "Johnson", "email": "alice.johnson@example.com", "age": 20, "courseIds": [1, 2] }
{ "firstName": "Bob", "lastName": "Smith", "email": "bob.smith@example.com", "age": 22, "courseIds": [2, 3] }
{ "firstName": "Clara", "lastName": "Davis", "email": "clara.davis@example.com", "age": 19, "courseIds": [1, 3] }
```
