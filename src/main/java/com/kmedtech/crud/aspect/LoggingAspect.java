package com.kmedtech.crud.aspect;

import com.kmedtech.crud.annotation.LogExecution;
import lombok.extern.slf4j.Slf4j;
import org.aspectj.lang.JoinPoint;
import org.aspectj.lang.annotation.After;
import org.aspectj.lang.annotation.AfterReturning;
import org.aspectj.lang.annotation.Aspect;
import org.aspectj.lang.annotation.Before;
import org.springframework.core.annotation.Order;
import org.springframework.stereotype.Component;

import java.util.Arrays;

@Aspect
@Component
@Order(1)
@Slf4j
public class LoggingAspect {

    @Before("com.kmedtech.crud.aspect.CommonPointcuts.serviceLayerExecution() && com.kmedtech.crud.aspect.CommonPointcuts.logExecutionAnnotation() && @annotation(logExecution)")
    public void logMethodEntry(JoinPoint joinPoint, LogExecution logExecution) {
        log.info("service.entry method={} operation={} args={}",
                joinPoint.getSignature().toShortString(),
                logExecution.value(),
                Arrays.toString(joinPoint.getArgs()));
    }

    @After("com.kmedtech.crud.aspect.CommonPointcuts.serviceLayerExecution() && com.kmedtech.crud.aspect.CommonPointcuts.logExecutionAnnotation()")
    public void logMethodExit(JoinPoint joinPoint) {
        log.info("service.exit method={}", joinPoint.getSignature().toShortString());
    }

    @AfterReturning(pointcut = "com.kmedtech.crud.aspect.CommonPointcuts.serviceLayerExecution() && com.kmedtech.crud.aspect.CommonPointcuts.logExecutionAnnotation()", returning = "result")
    public void logMethodSuccess(JoinPoint joinPoint, Object result) {
        log.info("service.success method={} result={}", joinPoint.getSignature().toShortString(), result);
    }
}
