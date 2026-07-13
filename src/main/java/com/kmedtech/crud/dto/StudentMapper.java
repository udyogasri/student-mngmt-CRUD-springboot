package com.kmedtech.crud.dto;

import com.kmedtech.crud.model.Course;
import com.kmedtech.crud.model.Student;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

import java.util.Set;
import java.util.stream.Collectors;

@Mapper(componentModel = "spring")
public interface StudentMapper {

    @Mapping(target = "courseIds", source = "courses")
    StudentDTO toDTO(Student student);

    @Mapping(target = "courses", ignore = true)
    Student toEntity(StudentDTO dto);

    default Set<Long> mapCoursesToIds(Set<Course> courses) {
        if (courses == null) {
            return null;
        }
        return courses.stream().map(Course::getId).collect(Collectors.toSet());
    }
}
