package com.kmedtech.crud.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
public class RootController {

    @GetMapping("/")
    public Map<String, Object> root() {
        return Map.of(
                "message", "Student Management API is running",
                "swagger", "/swagger-ui/index.html",
                "openapi", "/v3/api-docs"
        );
    }
}
