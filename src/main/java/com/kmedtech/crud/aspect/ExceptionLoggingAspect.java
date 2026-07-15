package com.kmedtech.crud.aspect;

import lombok.extern.slf4j.Slf4j;
import org.aspectj.lang.JoinPoint;
import org.aspectj.lang.annotation.AfterThrowing;
import org.aspectj.lang.annotation.Aspect;
import org.springframework.core.annotation.Order;
import org.springframework.stereotype.Component;

@Aspect
@Component
@Order(3)
@Slf4j
public class ExceptionLoggingAspect {

    @AfterThrowing(pointcut = "com.kmedtech.crud.aspect.CommonPointcuts.serviceLayerExecution()", throwing = "exception")
    public void logException(JoinPoint joinPoint, Throwable exception) {
        log.error("service.exception method={} exceptionType={} message={}",
                joinPoint.getSignature().toShortString(),
                exception.getClass().getSimpleName(),
                exception.getMessage());
    }
}
