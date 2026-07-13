package com.kmedtech.crud.dto;

import com.kmedtech.crud.model.Course;
import com.kmedtech.crud.model.Student;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

import java.util.Set;
import java.util.stream.Collectors;

@Mapper(componentModel = "spring")
public interface CourseMapper {

    @Mapping(target = "studentIds", source = "students")
    CourseDTO toDTO(Course course);

    @Mapping(target = "students", ignore = true)
    Course toEntity(CourseDTO dto);

    default Set<Long> mapStudentsToIds(Set<Student> students) {
        if (students == null) {
            return null;
        }
        return students.stream().map(Student::getId).collect(Collectors.toSet());
    }
}
