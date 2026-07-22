package com.kmedtech.crud.controller;

import com.kmedtech.crud.dto.CourseDTO;
import com.kmedtech.crud.dto.UserDTO;
import com.kmedtech.crud.service.CourseService;
import com.kmedtech.crud.service.CourseService.CourseUpdateResult;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.validation.annotation.Validated;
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
        List<CourseDTO> courses = courseService.getAllCourses();
        log.info("GET /api/courses - returned {} record(s)", courses.size());
        return ResponseEntity.ok(courses);
    }

    // GET course by ID - GET http://localhost:8080/api/courses/{id}
    @GetMapping("/{id}")
    public ResponseEntity<CourseDTO> getCourseById(@PathVariable Long id) {
        CourseDTO course = courseService.getCourseById(id);
        log.info("GET /api/courses/{} - found course name={}", id, course.getName());
        return ResponseEntity.ok(course);
    }

    // CREATE a course - POST http://localhost:8080/api/courses
    @PreAuthorize("hasAnyAuthority('admin','faculty')")
    @PostMapping
    public ResponseEntity<CourseDTO> createCourse(@Valid @RequestBody CourseDTO courseDTO) {
        CourseDTO createdCourse = courseService.createCourse(courseDTO);
        log.info("POST /api/courses - created id={} name={}", createdCourse.getId(), createdCourse.getName());
        return new ResponseEntity<>(createdCourse, HttpStatus.CREATED);
    }

    // UPDATE a course - PUT http://localhost:8080/api/courses/{id}
    @PreAuthorize("hasAnyAuthority('admin','faculty')")
    @PutMapping("/{id}")
    public ResponseEntity<CourseDTO> updateCourse(@PathVariable Long id, @Valid @RequestBody CourseDTO courseDTO) {
        CourseUpdateResult result = courseService.updateCourse(id, courseDTO);
        log.info("PUT /api/courses/{} - {}", id, result.changes());
        return ResponseEntity.ok(result.dto());
    }

    // DELETE a course - DELETE http://localhost:8080/api/courses/{id}
    @PreAuthorize("hasAnyAuthority('admin','faculty')")
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteCourse(@PathVariable Long id) {
        courseService.deleteCourse(id);
        log.info("DELETE /api/courses/{} - course removed", id);
        return ResponseEntity.noContent().build();
    }

    // GET all users enrolled in a course - GET http://localhost:8080/api/courses/{id}/students
    @PreAuthorize("hasAnyAuthority('admin','faculty')")
    @GetMapping("/{id}/students")
    public ResponseEntity<List<UserDTO>> getUsersForCourse(@PathVariable Long id) {
        List<UserDTO> users = courseService.getUsersForCourse(id);
        log.info("GET /api/courses/{}/students - returned {} user(s)", id, users.size());
        return ResponseEntity.ok(users);
    }
}
