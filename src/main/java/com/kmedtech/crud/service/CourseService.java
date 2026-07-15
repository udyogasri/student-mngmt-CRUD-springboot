package com.kmedtech.crud.service;

import com.kmedtech.crud.annotation.Audit;
import com.kmedtech.crud.annotation.LogExecution;
import com.kmedtech.crud.dto.CourseDTO;
import com.kmedtech.crud.dto.CourseMapper;
import com.kmedtech.crud.dto.StudentDTO;
import com.kmedtech.crud.dto.StudentMapper;
import com.kmedtech.crud.model.Course;
import com.kmedtech.crud.repository.CourseRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.ArrayList;
import java.util.List;

@Service
@RequiredArgsConstructor
public class CourseService {

    private final CourseRepository courseRepository;
    private final CourseMapper courseMapper;
    private final StudentMapper studentMapper;

    // Helper — reused internally
    private Course findCourseEntityById(Long id) {
        return courseRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Course not found with id: " + id));
    }

    // Retrieve all courses as DTOs
    public List<CourseDTO> getAllCourses() {
        return courseRepository.findAll()
                .stream()
                .map(courseMapper::toDTO)
                .toList();
    }

    // Retrieve a course by ID as DTO
    public CourseDTO getCourseById(Long id) {
        return courseMapper.toDTO(findCourseEntityById(id));
    }

    // Create a new course from DTO and return DTO
    @LogExecution("create-course")
    @Audit(operation = "CREATE_COURSE")
    public CourseDTO createCourse(CourseDTO courseDTO) {
        if (courseRepository.findByName(courseDTO.getName()).isPresent()) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST, "Course name already exists: " + courseDTO.getName());
        }
        Course course = courseMapper.toEntity(courseDTO);
        course.setId(null); // ensure DB generates the ID
        return courseMapper.toDTO(courseRepository.save(course));
    }

    // Update an existing course
    @LogExecution("update-course")
    @Audit(operation = "UPDATE_COURSE")
    public CourseUpdateResult updateCourse(Long id, CourseDTO courseDTO) {
        Course course = findCourseEntityById(id);

        if (!course.getName().equalsIgnoreCase(courseDTO.getName()) &&
                courseRepository.findByName(courseDTO.getName()).isPresent()) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST, "Course name already exists: " + courseDTO.getName());
        }

        // Track what actually changed before applying updates
        List<String> changes = new ArrayList<>();
        if (!course.getName().equals(courseDTO.getName()))
            changes.add("name: '" + course.getName() + "' -> '" + courseDTO.getName() + "'");
        if (courseDTO.getDescription() != null && !courseDTO.getDescription().equals(course.getDescription()))
            changes.add("description: '" + course.getDescription() + "' -> '" + courseDTO.getDescription() + "'");

        course.setName(courseDTO.getName());
        course.setDescription(courseDTO.getDescription());

        String changeSummary = changes.isEmpty() ? "no changes" : String.join(", ", changes);
        return new CourseUpdateResult(courseMapper.toDTO(courseRepository.save(course)), changeSummary);
    }

    // Holds the updated DTO and a human-readable change summary for logging
    public record CourseUpdateResult(CourseDTO dto, String changes) {}

    // Delete a course by ID
    @LogExecution("delete-course")
    @Audit(operation = "DELETE_COURSE")
    public void deleteCourse(Long id) {
        courseRepository.delete(findCourseEntityById(id));
    }

    // Get all students enrolled in a course
    public List<StudentDTO> getStudentsForCourse(Long courseId) {
        Course course = findCourseEntityById(courseId);
        return course.getStudents()
                .stream()
                .map(studentMapper::toDTO)
                .toList();
    }
}
