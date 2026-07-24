package com.kmedtech.crud.controller;

import com.kmedtech.crud.dto.CourseDTO;
import com.kmedtech.crud.dto.UserDTO;
import com.kmedtech.crud.dto.UserWithCoursesDTO;
import com.kmedtech.crud.service.UserService;
import com.kmedtech.crud.service.UserService.UserUpdateResult;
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
@RequestMapping("/api/users")
@RequiredArgsConstructor
public class UserController {

    private final UserService userService;

    // GET all users - GET http://localhost:8080/api/users
    @PreAuthorize("hasAnyAuthority('admin','faculty')")
    @GetMapping
    public ResponseEntity<List<UserDTO>> getAllUsers() {
        List<UserDTO> users = userService.getAllUsers();
        log.info("GET /api/users - returned {} record(s)", users.size());
        return ResponseEntity.ok(users);
    }

    // GET user by ID - GET http://localhost:8080/api/users/{id}
    @PreAuthorize("hasAnyAuthority('admin','faculty') or @userService.isCurrentUserId(#id)")
    @GetMapping("/{id}")
    public ResponseEntity<UserDTO> getUserById(@PathVariable Long id) {
        UserDTO user = userService.getUserById(id);
        log.info("GET /api/users/{} - found user email={}", id, user.getEmail());
        return ResponseEntity.ok(user);
    }

    // CREATE a user - POST http://localhost:8080/api/users
    @PreAuthorize("hasAnyAuthority('admin','faculty')")
    @PostMapping
    public ResponseEntity<UserDTO> createUser(@Valid @RequestBody UserDTO userDTO) {
        UserDTO createdUser = userService.createUser(userDTO);
        log.info("POST /api/users - created id={} email={}", createdUser.getId(), createdUser.getEmail());
        return new ResponseEntity<>(createdUser, HttpStatus.CREATED);
    }

    // UPDATE a user - PUT http://localhost:8080/api/users/{id}
    @PreAuthorize("hasAnyAuthority('admin','faculty') or @userService.isCurrentUserId(#id)")
    @PutMapping("/{id}")
    public ResponseEntity<UserDTO> updateUser(@PathVariable Long id, @Valid @RequestBody UserDTO userDetailsDTO) {
        UserUpdateResult result = userService.updateUser(id, userDetailsDTO);
        log.info("PUT /api/users/{} - {}", id, result.changes());
        return ResponseEntity.ok(result.dto());
    }

    // DELETE a user - DELETE http://localhost:8080/api/users/{id}
    @PreAuthorize("hasAnyAuthority('admin','faculty')")
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteUser(@PathVariable Long id) {
        userService.deleteUser(id);
        log.info("DELETE /api/users/{} - user removed", id);
        return ResponseEntity.noContent().build();
    }

    // GET courses a user is enrolled in - GET http://localhost:8080/api/users/{id}/courses
    @PreAuthorize("hasAnyAuthority('admin','faculty') or @userService.isCurrentUserId(#id)")
    @GetMapping("/{id}/courses")
    public ResponseEntity<List<CourseDTO>> getCoursesForUser(@PathVariable Long id) {
        List<CourseDTO> courses = userService.getCoursesForUser(id);
        log.info("GET /api/users/{}/courses - returned {} course(s)", id, courses.size());
        return ResponseEntity.ok(courses);
    }

    // GET all users with full course details - GET http://localhost:8080/api/users/with-courses
    @PreAuthorize("hasAnyAuthority('admin','faculty')")
    @GetMapping("/with-courses")
    public ResponseEntity<List<UserWithCoursesDTO>> getAllUsersWithCourses() {
        List<UserWithCoursesDTO> users = userService.getAllUsersWithCourses();
        log.info("GET /api/users/with-courses - returned {} record(s)", users.size());
        return ResponseEntity.ok(users);
    }
}
