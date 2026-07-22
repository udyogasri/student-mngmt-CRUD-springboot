package com.kmedtech.crud.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import lombok.ToString;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@ToString
public class AuthUserResponse {

    private Long id;
    private String fullName;
    private String email;
    private Integer age;
    private String role;
}
