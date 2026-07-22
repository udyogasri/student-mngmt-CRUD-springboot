package com.kmedtech.crud.aspect;

import lombok.extern.slf4j.Slf4j;
import org.aspectj.lang.ProceedingJoinPoint;
import org.aspectj.lang.annotation.Around;
import org.aspectj.lang.annotation.Aspect;
import org.springframework.core.annotation.Order;
import org.springframework.stereotype.Component;

@Aspect
@Component
@Order(2)
@Slf4j
public class PerformanceMonitoringAspect {

    @Around("com.kmedtech.crud.aspect.CommonPointcuts.serviceLayerExecution()")
    public Object profileExecution(ProceedingJoinPoint joinPoint) throws Throwable {
        long startTime = System.nanoTime();
        String methodName = joinPoint.getSignature().toShortString();

        try {
            return joinPoint.proceed();
        } finally {
            long elapsedMs = (System.nanoTime() - startTime) / 1_000_000;
            log.info("service.performance method={} durationMs={}ms", methodName, elapsedMs);
        }
    }
}
