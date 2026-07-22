package com.kmedtech.crud.aspect;

import org.aspectj.lang.annotation.Aspect;
import org.aspectj.lang.annotation.Pointcut;
import org.springframework.stereotype.Component;

@Aspect
@Component
public class CommonPointcuts {

    @Pointcut("execution(* com.kmedtech.crud.service..*(..))")
    public void serviceLayerExecution() {
    }

    @Pointcut("@annotation(com.kmedtech.crud.annotation.LogExecution)")
    public void logExecutionAnnotation() {
    }

    @Pointcut("@annotation(com.kmedtech.crud.annotation.Audit)")
    public void auditAnnotation() {
    }
}
