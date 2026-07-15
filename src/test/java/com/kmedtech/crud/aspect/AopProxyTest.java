package com.kmedtech.crud.aspect;

import com.kmedtech.crud.dto.CourseMapper;
import com.kmedtech.crud.dto.StudentMapper;
import com.kmedtech.crud.repository.CourseRepository;
import com.kmedtech.crud.repository.StudentRepository;
import com.kmedtech.crud.service.StudentService;
import org.junit.jupiter.api.Test;
import org.springframework.aop.support.AopUtils;
import org.springframework.context.annotation.AnnotationConfigApplicationContext;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.EnableAspectJAutoProxy;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.Mockito.mock;

class AopProxyTest {

    @Test
    void studentServiceShouldBeProxyBasedForAopAdvice() {
        try (AnnotationConfigApplicationContext context = new AnnotationConfigApplicationContext(TestConfig.class)) {
            StudentService studentService = context.getBean(StudentService.class);
            assertThat(AopUtils.isAopProxy(studentService)).isTrue();
        }
    }

    @Configuration
    @EnableAspectJAutoProxy
    static class TestConfig {

        @Bean
        CommonPointcuts commonPointcuts() {
            return new CommonPointcuts();
        }

        @Bean
        LoggingAspect loggingAspect() {
            return new LoggingAspect();
        }

        @Bean
        PerformanceMonitoringAspect performanceMonitoringAspect() {
            return new PerformanceMonitoringAspect();
        }

        @Bean
        ExceptionLoggingAspect exceptionLoggingAspect() {
            return new ExceptionLoggingAspect();
        }

        @Bean
        AuditLoggingAspect auditLoggingAspect() {
            return new AuditLoggingAspect();
        }

        @Bean
        SecurityAspect securityAspect() {
            return new SecurityAspect();
        }

        @Bean
        StudentRepository studentRepository() {
            return mock(StudentRepository.class);
        }

        @Bean
        CourseRepository courseRepository() {
            return mock(CourseRepository.class);
        }

        @Bean
        StudentMapper studentMapper() {
            return mock(StudentMapper.class);
        }

        @Bean
        CourseMapper courseMapper() {
            return mock(CourseMapper.class);
        }

        @Bean
        StudentService studentService(StudentRepository studentRepository, CourseRepository courseRepository,
                                     StudentMapper studentMapper, CourseMapper courseMapper) {
            return new StudentService(studentRepository, courseRepository, studentMapper, courseMapper);
        }
    }
}
