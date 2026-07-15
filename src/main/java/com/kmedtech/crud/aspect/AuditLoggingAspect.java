package com.kmedtech.crud.aspect;

import com.kmedtech.crud.annotation.Audit;
import lombok.extern.slf4j.Slf4j;
import org.aspectj.lang.JoinPoint;
import org.aspectj.lang.annotation.AfterReturning;
import org.aspectj.lang.annotation.Aspect;
import org.springframework.core.annotation.Order;
import org.springframework.stereotype.Component;

@Aspect
@Component
@Order(4)
@Slf4j
public class AuditLoggingAspect {

    @AfterReturning(pointcut = "com.kmedtech.crud.aspect.CommonPointcuts.auditAnnotation()", returning = "result")
    public void logSuccessfulAudit(JoinPoint joinPoint, Object result, Audit audit) {
        log.info("audit.success operation={} method={} result={}",
                audit.operation(),
                joinPoint.getSignature().toShortString(),
                result);
    }
}
