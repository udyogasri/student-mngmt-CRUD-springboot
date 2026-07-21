package com.kmedtech.crud.aspect;

import com.kmedtech.crud.dto.CourseMapper;
import com.kmedtech.crud.dto.UserMapper;
import com.kmedtech.crud.repository.CourseRepository;
import com.kmedtech.crud.repository.RoleRepository;
import com.kmedtech.crud.repository.UserRepository;
import com.kmedtech.crud.service.UserService;
import org.junit.jupiter.api.Test;
import org.springframework.aop.support.AopUtils;
import org.springframework.context.annotation.AnnotationConfigApplicationContext;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.EnableAspectJAutoProxy;
import org.springframework.security.crypto.password.PasswordEncoder;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.Mockito.mock;

class AopProxyTest {

    @Test
    void userServiceShouldBeProxyBasedForAopAdvice() {
        try (AnnotationConfigApplicationContext context = new AnnotationConfigApplicationContext(TestConfig.class)) {
            UserService userService = context.getBean(UserService.class);
            assertThat(AopUtils.isAopProxy(userService)).isTrue();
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
        UserRepository userRepository() {
            return mock(UserRepository.class);
        }

        @Bean
        CourseRepository courseRepository() {
            return mock(CourseRepository.class);
        }

        @Bean
        UserMapper userMapper() {
            return mock(UserMapper.class);
        }

        @Bean
        CourseMapper courseMapper() {
            return mock(CourseMapper.class);
        }

        @Bean
        RoleRepository roleRepository() {
            return mock(RoleRepository.class);
        }

        @Bean
        PasswordEncoder passwordEncoder() {
            return mock(PasswordEncoder.class);
        }

        @Bean
        UserService userService(UserRepository userRepository, CourseRepository courseRepository,
                                     UserMapper userMapper, CourseMapper courseMapper,
                                     RoleRepository roleRepository, PasswordEncoder passwordEncoder) {
            return new UserService(userRepository, courseRepository, userMapper, courseMapper, roleRepository, passwordEncoder);
        }
    }
}
