package com.kmedtech.crud;

import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.EnableAspectJAutoProxy;

@Slf4j
@SpringBootApplication
@EnableAspectJAutoProxy
public class MySpringbootAppApplication {

    public static void main(String[] args) {
        SpringApplication.run(MySpringbootAppApplication.class, args);
        log.info("Welcome to Spring Boot Application");
    }

}
