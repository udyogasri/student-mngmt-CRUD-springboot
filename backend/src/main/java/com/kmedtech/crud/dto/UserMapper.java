package com.kmedtech.crud.dto;

import com.kmedtech.crud.model.Course;
import com.kmedtech.crud.model.User;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

import java.util.Set;
import java.util.stream.Collectors;

@Mapper(componentModel = "spring")
public interface UserMapper {

    @Mapping(target = "courseIds", source = "courses")
    @Mapping(target = "roleName", source = "role.roleName")
    UserDTO toDTO(User user);

    @Mapping(target = "courses", ignore = true)
    @Mapping(target = "role", ignore = true)
    User toEntity(UserDTO dto);

    default Set<Long> mapCoursesToIds(Set<Course> courses) {
        if (courses == null) {
            return null;
        }
        return courses.stream().map(Course::getId).collect(Collectors.toSet());
    }
}
