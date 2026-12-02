package com.example.demo.exceptions;

import java.time.LocalDateTime;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import org.springframework.web.servlet.resource.NoResourceFoundException;

import jakarta.servlet.http.HttpServletRequest;

@RestControllerAdvice
public class GlobalExceptionHandler {

    @ExceptionHandler(AdmissionNotFoundException.class)
    public ResponseEntity<ErrorResponse> handleNotFound(AdmissionNotFoundException ex,HttpServletRequest request) {
        ErrorResponse error = new ErrorResponse(
                LocalDateTime.now(),
                HttpStatus.NOT_FOUND.value(),
                ex.getMessage(),
                request.getRequestURI()
        );
        return ResponseEntity
        		.status(HttpStatus.NOT_FOUND)
                .body(error);
    }
    
    @ExceptionHandler(EmailValidateException.class)
    public ResponseEntity<ErrorResponse> handleNotFound(EmailValidateException ex,HttpServletRequest request) {
        ErrorResponse error = new ErrorResponse(
                LocalDateTime.now(),
                HttpStatus.NOT_FOUND.value(),
                ex.getMessage(),
                request.getRequestURI()
        );
        return ResponseEntity
        		.status(HttpStatus.NOT_FOUND)
                .body(error);
    }
    
    @ExceptionHandler(MobileNumberValidateException.class)
    public ResponseEntity<ErrorResponse> handleNotFound(MobileNumberValidateException ex,HttpServletRequest request) {
        ErrorResponse error = new ErrorResponse(
                LocalDateTime.now(),
                HttpStatus.NOT_FOUND.value(),
                ex.getMessage(),
                request.getRequestURI()
        );
        return ResponseEntity
        		.status(HttpStatus.NOT_FOUND)
                .body(error);
    }
    
    @ExceptionHandler(StudentEmailException.class)
    public ResponseEntity<ErrorResponse> handleNotFound(StudentEmailException ex,HttpServletRequest request) {
        ErrorResponse error = new ErrorResponse(
                LocalDateTime.now(),
                HttpStatus.NOT_FOUND.value(),
                ex.getMessage(),
                request.getRequestURI()
        );
        return ResponseEntity
        		.status(HttpStatus.NOT_FOUND)
                .body(error);
    }
}