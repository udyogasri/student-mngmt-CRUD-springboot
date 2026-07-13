package com.kmedtech.crud.controller;

import com.kmedtech.crud.dto.CourseDTO;
import com.kmedtech.crud.dto.StudentDTO;
import com.kmedtech.crud.dto.StudentWithCoursesDTO;
import com.kmedtech.crud.service.StudentService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@Slf4j
@RestController
@RequestMapping("/api/students")
@RequiredArgsConstructor
public class StudentController {

    private final StudentService studentService;

    // GET all students - GET http://localhost:8080/api/students
    @GetMapping
    public ResponseEntity<List<StudentDTO>> getAllStudents() {
        log.info("Received request to fetch all students");
        List<StudentDTO> students = studentService.getAllStudents();
        log.info("Successfully fetched {} students", students.size());
        return ResponseEntity.ok(students);
    }

    // GET student by ID - GET http://localhost:8080/api/students/{id}
    @GetMapping("/{id}")
    public ResponseEntity<StudentDTO> getStudentById(@PathVariable Long id) {
        log.info("Received request to fetch student with ID: {}", id);
        StudentDTO student = studentService.getStudentById(id);
        log.info("Successfully fetched student details for ID: {}", id);
        return ResponseEntity.ok(student);
    }

    // CREATE a student - POST http://localhost:8080/api/students
    @PostMapping
    public ResponseEntity<StudentDTO> createStudent(@RequestBody StudentDTO studentDTO) {
        log.info("Received request to create a new student: {}", studentDTO);
        StudentDTO createdStudent = studentService.createStudent(studentDTO);
        log.info("Successfully created student with ID: {}", createdStudent.getId());
        return new ResponseEntity<>(createdStudent, HttpStatus.CREATED);
    }

    // UPDATE a student - PUT http://localhost:8080/api/students/{id}
    @PutMapping("/{id}")
    public ResponseEntity<StudentDTO> updateStudent(@PathVariable Long id, @RequestBody StudentDTO studentDetailsDTO) {
        log.info("Received request to update student with ID: {}", id);
        StudentDTO updatedStudent = studentService.updateStudent(id, studentDetailsDTO);
        log.info("Successfully updated student with ID: {}", id);
        return ResponseEntity.ok(updatedStudent);
    }

    // DELETE a student - DELETE http://localhost:8080/api/students/{id}
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteStudent(@PathVariable Long id) {
        log.info("Received request to delete student with ID: {}", id);
        studentService.deleteStudent(id);
        log.info("Successfully deleted student with ID: {}", id);
        return ResponseEntity.noContent().build();
    }

    // GET courses a student is enrolled in - GET http://localhost:8080/api/students/{id}/courses
    @GetMapping("/{id}/courses")
    public ResponseEntity<List<CourseDTO>> getCoursesForStudent(@PathVariable Long id) {
        log.info("Received request to fetch courses for student with ID: {}", id);
        List<CourseDTO> courses = studentService.getCoursesForStudent(id);
        log.info("Student ID: {} is enrolled in {} course(s)", id, courses.size());
        return ResponseEntity.ok(courses);
    }

    // GET all students with full course details - GET http://localhost:8080/api/students/with-courses
    @GetMapping("/with-courses")
    public ResponseEntity<List<StudentWithCoursesDTO>> getAllStudentsWithCourses() {
        log.info("Received request to fetch all students with full course details");
        List<StudentWithCoursesDTO> students = studentService.getAllStudentsWithCourses();
        log.info("Successfully fetched {} students with course details", students.size());
        return ResponseEntity.ok(students);
    }
}
