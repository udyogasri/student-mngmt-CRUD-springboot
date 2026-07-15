package com.kmedtech.crud.aspect;

import lombok.extern.slf4j.Slf4j;
import org.aspectj.lang.JoinPoint;
import org.aspectj.lang.annotation.Aspect;
import org.aspectj.lang.annotation.Before;
import org.springframework.core.annotation.Order;
import org.springframework.stereotype.Component;

@Aspect
@Component
@Order(0)
@Slf4j
public class SecurityAspect {

    @Before("com.kmedtech.crud.aspect.CommonPointcuts.serviceLayerExecution()")
    public void validateToken(JoinPoint joinPoint) {
        log.info("security.check method={} token=simulated-valid-token", joinPoint.getSignature().toShortString());
    }
}
