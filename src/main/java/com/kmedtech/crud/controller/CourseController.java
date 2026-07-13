package com.kmedtech.crud.controller;

import com.kmedtech.crud.dto.CourseDTO;
import com.kmedtech.crud.dto.StudentDTO;
import com.kmedtech.crud.service.CourseService;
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
@RequestMapping("/api/courses")
@RequiredArgsConstructor
public class CourseController {

    private final CourseService courseService;

    // GET all courses - GET http://localhost:8080/api/courses
    @GetMapping
    public ResponseEntity<List<CourseDTO>> getAllCourses() {
        log.info("Received request to fetch all courses");
        List<CourseDTO> courses = courseService.getAllCourses();
        log.info("Successfully fetched {} courses", courses.size());
        return ResponseEntity.ok(courses);
    }

    // GET course by ID - GET http://localhost:8080/api/courses/{id}
    @GetMapping("/{id}")
    public ResponseEntity<CourseDTO> getCourseById(@PathVariable Long id) {
        log.info("Received request to fetch course with ID: {}", id);
        CourseDTO course = courseService.getCourseById(id);
        log.info("Successfully fetched course details for ID: {}", id);
        return ResponseEntity.ok(course);
    }

    // CREATE a course - POST http://localhost:8080/api/courses
    @PostMapping
    public ResponseEntity<CourseDTO> createCourse(@RequestBody CourseDTO courseDTO) {
        log.info("Received request to create a new course: {}", courseDTO);
        CourseDTO createdCourse = courseService.createCourse(courseDTO);
        log.info("Successfully created course with ID: {}", createdCourse.getId());
        return new ResponseEntity<>(createdCourse, HttpStatus.CREATED);
    }

    // UPDATE a course - PUT http://localhost:8080/api/courses/{id}
    @PutMapping("/{id}")
    public ResponseEntity<CourseDTO> updateCourse(@PathVariable Long id, @RequestBody CourseDTO courseDTO) {
        log.info("Received request to update course with ID: {}", id);
        CourseDTO updatedCourse = courseService.updateCourse(id, courseDTO);
        log.info("Successfully updated course with ID: {}", id);
        return ResponseEntity.ok(updatedCourse);
    }

    // DELETE a course - DELETE http://localhost:8080/api/courses/{id}
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteCourse(@PathVariable Long id) {
        log.info("Received request to delete course with ID: {}", id);
        courseService.deleteCourse(id);
        log.info("Successfully deleted course with ID: {}", id);
        return ResponseEntity.noContent().build();
    }

    // GET all students enrolled in a course - GET http://localhost:8080/api/courses/{id}/students
    @GetMapping("/{id}/students")
    public ResponseEntity<List<StudentDTO>> getStudentsForCourse(@PathVariable Long id) {
        log.info("Received request to fetch students enrolled in course with ID: {}", id);
        List<StudentDTO> students = courseService.getStudentsForCourse(id);
        log.info("Course ID: {} has {} enrolled student(s)", id, students.size());
        return ResponseEntity.ok(students);
    }
}
