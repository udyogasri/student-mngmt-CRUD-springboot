package com.kmedtech.crud.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import lombok.ToString;

import java.util.Set;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@ToString
public class CourseDTO {

    private Long id;
    private String name;
    private String description;
    private Set<Long> studentIds; // IDs only — avoids exposing the full Student entity
}
