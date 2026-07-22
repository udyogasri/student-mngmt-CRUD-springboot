package com.kmedtech.crud.config;

import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
public class WebConfig implements WebMvcConfigurer {

    @Override
    public void addCorsMappings(CorsRegistry registry) {
        registry.addMapping("/api/**")
            .allowedOrigins(
                "http://localhost:5173",    // Frontend dev server
                "http://localhost:5174",    // Alternate Vite port
                "http://127.0.0.1:5173",
                "http://127.0.0.1:5174",
                "http://localhost:3000",    // Alternative dev port
                "http://localhost:8080"     // Backend itself (for testing)
            )
                .allowedMethods("GET", "POST", "PUT", "DELETE", "OPTIONS")
                .allowedHeaders("*")
                .allowCredentials(true)
                .maxAge(3600);
    }
}
