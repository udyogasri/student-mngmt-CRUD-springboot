package com.kmedtech.crud.service;

import com.kmedtech.crud.annotation.Audit;
import com.kmedtech.crud.annotation.LogExecution;
import com.kmedtech.crud.dto.CourseDTO;
import com.kmedtech.crud.dto.CourseMapper;
import com.kmedtech.crud.dto.UserDTO;
import com.kmedtech.crud.dto.UserMapper;
import com.kmedtech.crud.model.Course;
import com.kmedtech.crud.model.User;
import com.kmedtech.crud.repository.CourseRepository;
import com.kmedtech.crud.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.ArrayList;
import java.util.HashSet;
import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class CourseService {

    private final CourseRepository courseRepository;
    private final UserRepository userRepository;
    private final CourseMapper courseMapper;
    private final UserMapper userMapper;

    // Helper — reused internally
    private Course findCourseEntityById(Long id) {
        return courseRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Course not found with id: " + id));
    }

    // Retrieve all courses as DTOs
    public List<CourseDTO> getAllCourses() {
        User currentUser = getCurrentAuthenticatedUser();
        List<Course> courses = courseRepository.findAll();

        if (hasRole(currentUser, "admin")) {
            return courses.stream().map(courseMapper::toDTO).toList();
        }

        if (hasRole(currentUser, "faculty")) {
            return courses.stream()
                    .filter(course -> course.getUsers().stream()
                            .map(User::getId)
                            .anyMatch(id -> id.equals(currentUser.getId())))
                    .map(courseMapper::toDTO)
                    .toList();
        }

        return courses.stream()
                .filter(course -> course.getUsers().stream()
                        .map(User::getId)
                        .anyMatch(id -> id.equals(currentUser.getId())))
                .map(courseMapper::toDTO)
                .toList();
    }

    // Retrieve a course by ID as DTO
    public CourseDTO getCourseById(Long id) {
        User currentUser = getCurrentAuthenticatedUser();
        Course course = findCourseEntityById(id);

        if (hasRole(currentUser, "admin")) {
            return courseMapper.toDTO(course);
        }

        boolean isAssignedToCurrentUser = course.getUsers().stream()
                .map(User::getId)
                .anyMatch(userId -> userId.equals(currentUser.getId()));

        if (!isAssignedToCurrentUser) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Not authorized to access this course");
        }

        return courseMapper.toDTO(course);
    }

    // Create a new course from DTO and return DTO
    @LogExecution("create-course")
    @Audit(operation = "CREATE_COURSE")
    public CourseDTO createCourse(CourseDTO courseDTO) {
        User currentUser = getCurrentAuthenticatedUser();
        if (!hasRole(currentUser, "admin")) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Only administrators can create courses");
        }

        if (courseRepository.findByName(courseDTO.getName()).isPresent()) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST, "Course name already exists: " + courseDTO.getName());
        }
        Course course = courseMapper.toEntity(courseDTO);
        course.setId(null);
        attachUsers(course, courseDTO.getUserIds());
        return courseMapper.toDTO(courseRepository.save(course));
    }

    // Update an existing course
    @LogExecution("update-course")
    @Audit(operation = "UPDATE_COURSE")
    public CourseUpdateResult updateCourse(Long id, CourseDTO courseDTO) {
        User currentUser = getCurrentAuthenticatedUser();
        if (!hasRole(currentUser, "admin")) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Only administrators can update course details");
        }

        Course course = findCourseEntityById(id);

        if (!course.getName().equalsIgnoreCase(courseDTO.getName()) &&
                courseRepository.findByName(courseDTO.getName()).isPresent()) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST, "Course name already exists: " + courseDTO.getName());
        }

        List<String> changes = new ArrayList<>();
        if (!course.getName().equals(courseDTO.getName()))
            changes.add("name: '" + course.getName() + "' -> '" + courseDTO.getName() + "'");
        if (courseDTO.getDescription() != null && !courseDTO.getDescription().equals(course.getDescription()))
            changes.add("description: '" + course.getDescription() + "' -> '" + courseDTO.getDescription() + "'");

        Set<Long> currentUserIds = course.getUsers().stream().map(User::getId).collect(Collectors.toSet());
        Set<Long> incomingUserIds = courseDTO.getUserIds() != null ? courseDTO.getUserIds() : new HashSet<>();
        if (!currentUserIds.equals(incomingUserIds)) {
            changes.add("userIds: " + currentUserIds + " -> " + incomingUserIds);
        }

        course.setName(courseDTO.getName());
        course.setDescription(courseDTO.getDescription());
        course.setUsers(new HashSet<>());
        attachUsers(course, incomingUserIds);

        String changeSummary = changes.isEmpty() ? "no changes" : String.join(", ", changes);
        return new CourseUpdateResult(courseMapper.toDTO(courseRepository.save(course)), changeSummary);
    }

    private void attachUsers(Course course, Set<Long> userIds) {
        if (userIds == null || userIds.isEmpty()) {
            return;
        }

        for (Long userId : userIds) {
            User user = userRepository.findById(userId)
                    .orElseThrow(() -> new ResponseStatusException(HttpStatus.BAD_REQUEST,
                            "User not found with id: " + userId));
            course.addUser(user);
        }
    }

    // Holds the updated DTO and a human-readable change summary for logging
    public record CourseUpdateResult(CourseDTO dto, String changes) {}

    // Delete a course by ID
    @LogExecution("delete-course")
    @Audit(operation = "DELETE_COURSE")
    public void deleteCourse(Long id) {
        User currentUser = getCurrentAuthenticatedUser();
        if (!hasRole(currentUser, "admin")) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Only administrators can delete courses");
        }
        courseRepository.delete(findCourseEntityById(id));
    }

    // Get all students enrolled in a course
    public List<UserDTO> getUsersForCourse(Long courseId) {
        User currentUser = getCurrentAuthenticatedUser();
        Course course = findCourseEntityById(courseId);

        if (!hasRole(currentUser, "admin")) {
            boolean isAssignedToCurrentUser = course.getUsers().stream()
                    .map(User::getId)
                    .anyMatch(userId -> userId.equals(currentUser.getId()));

            if (!isAssignedToCurrentUser) {
                throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Not authorized to view this course roster");
            }
        }

        return course.getUsers()
                .stream()
                .filter(user -> hasRole(user, "student"))
                .map(userMapper::toDTO)
                .toList();
    }

    private User getCurrentAuthenticatedUser() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        if (authentication == null || authentication.getName() == null) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Authentication required");
        }

        return userRepository.findByEmail(authentication.getName())
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Authenticated user not found"));
    }

    private boolean hasRole(User user, String roleName) {
        if (user == null || user.getRole() == null || user.getRole().getRoleName() == null || roleName == null) {
            return false;
        }
        return user.getRole().getRoleName().equals(roleName);
    }
}
