package com.kmedtech.crud.dto;

import com.kmedtech.crud.model.Course;
import com.kmedtech.crud.model.User;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

import java.util.Set;
import java.util.stream.Collectors;

@Mapper(componentModel = "spring")
public interface CourseMapper {

    @Mapping(target = "userIds", source = "users")
    CourseDTO toDTO(Course course);

    @Mapping(target = "users", ignore = true)
    Course toEntity(CourseDTO dto);

    default Set<Long> mapUsersToIds(Set<User> users) {
        if (users == null) {
            return null;
        }
        return users.stream().map(User::getId).collect(Collectors.toSet());
    }
}
