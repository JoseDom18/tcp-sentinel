package com.hefesto.tcpsentinel.common.adapter.in.web;


import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.AuthenticationException;
import org.springframework.security.authentication.DisabledException;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ControllerAdvice;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.context.request.WebRequest;
import com.hefesto.tcpsentinel.users.domain.exceptions.UserAlreadyExistsException;
import com.hefesto.tcpsentinel.auxiliary.domain.exceptions.AuxiliaryAlreadyExistsException;
import com.hefesto.tcpsentinel.auxiliary.domain.exceptions.AuxiliaryNotFoundException;
import com.hefesto.tcpsentinel.plcmanagement.domain.exceptions.PlcAlreadyExistsException;
import com.hefesto.tcpsentinel.plcmanagement.domain.exceptions.PlcInUseException;
import com.hefesto.tcpsentinel.plcmanagement.domain.exceptions.PlcNotFoundException;

import lombok.extern.slf4j.Slf4j;

@ControllerAdvice
@Slf4j
public class GlobalExceptionHandler {

    @ExceptionHandler(AuthenticationException.class)
    public ResponseEntity<StandardErrorResponse> handleAuthenticationException(AuthenticationException ex, WebRequest request) {
        log.warn("Authentication failed: {}", ex.getMessage());
        StandardErrorResponse response = new StandardErrorResponse(
                HttpStatus.UNAUTHORIZED.value(),
                "Unauthorized",
                "Credenciales inválidas o token expirado",
                request.getDescription(false).replace("uri=", "")
        );
        return new ResponseEntity<>(response, HttpStatus.UNAUTHORIZED);
    }

    @ExceptionHandler(DisabledException.class)
    public ResponseEntity<StandardErrorResponse> handleDisabledException(DisabledException ex, WebRequest request) {
        log.warn("User is disabled: {}", ex.getMessage());
        StandardErrorResponse response = new StandardErrorResponse(
                HttpStatus.FORBIDDEN.value(),
                "Forbidden",
                ex.getMessage(), // "Usuario inactivo"
                request.getDescription(false).replace("uri=", "")
        );
        return new ResponseEntity<>(response, HttpStatus.FORBIDDEN);
    }

    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<StandardErrorResponse> handleValidationException(MethodArgumentNotValidException ex, WebRequest request) {
        log.warn("Validation error: {}", ex.getMessage());
        StandardErrorResponse response = new StandardErrorResponse(
                HttpStatus.BAD_REQUEST.value(),
                "Bad Request",
                "Error en la validación de los datos enviados",
                request.getDescription(false).replace("uri=", "")
        );
        return new ResponseEntity<>(response, HttpStatus.BAD_REQUEST);
    }

    @ExceptionHandler(IllegalArgumentException.class)
    public ResponseEntity<StandardErrorResponse> handleIllegalArgumentException(IllegalArgumentException ex, WebRequest request) {
        log.warn("Illegal argument: {}", ex.getMessage());
        StandardErrorResponse response = new StandardErrorResponse(
                HttpStatus.BAD_REQUEST.value(),
                "Bad Request",
                ex.getMessage(),
                request.getDescription(false).replace("uri=", "")
        );
        return new ResponseEntity<>(response, HttpStatus.BAD_REQUEST);
    }

    @ExceptionHandler(UserAlreadyExistsException.class)
    public ResponseEntity<StandardErrorResponse> handleUserAlreadyExistsException(UserAlreadyExistsException ex, WebRequest request) {
        log.warn("User already exists: {}", ex.getMessage());
        StandardErrorResponse response = new StandardErrorResponse(
                HttpStatus.CONFLICT.value(),
                "Conflict",
                ex.getMessage(),
                request.getDescription(false).replace("uri=", "")
        );
        return new ResponseEntity<>(response, HttpStatus.CONFLICT);
    }

    @ExceptionHandler(AuxiliaryAlreadyExistsException.class)
    public ResponseEntity<StandardErrorResponse> handleAuxiliaryAlreadyExistsException(AuxiliaryAlreadyExistsException ex, WebRequest request) {
        log.warn("Auxiliary already exists: {}", ex.getMessage());
        StandardErrorResponse response = new StandardErrorResponse(
                HttpStatus.CONFLICT.value(),
                "Conflict",
                ex.getMessage(),
                request.getDescription(false).replace("uri=", "")
        );
        return new ResponseEntity<>(response, HttpStatus.CONFLICT);
    }

    @ExceptionHandler(PlcAlreadyExistsException.class)
    public ResponseEntity<StandardErrorResponse> handlePlcAlreadyExistsException(PlcAlreadyExistsException ex, WebRequest request) {
        log.warn("PLC already exists: {}", ex.getMessage());
        StandardErrorResponse response = new StandardErrorResponse(
                HttpStatus.CONFLICT.value(),
                "Conflict",
                ex.getMessage(),
                request.getDescription(false).replace("uri=", "")
        );
        return new ResponseEntity<>(response, HttpStatus.CONFLICT);
    }

    @ExceptionHandler(PlcInUseException.class)
    public ResponseEntity<StandardErrorResponse> handlePlcInUseException(PlcInUseException ex, WebRequest request) {
        log.warn("PLC in use: {}", ex.getMessage());
        StandardErrorResponse response = new StandardErrorResponse(
                HttpStatus.CONFLICT.value(),
                "Conflict",
                ex.getMessage(),
                request.getDescription(false).replace("uri=", "")
        );
        return new ResponseEntity<>(response, HttpStatus.CONFLICT);
    }

    @ExceptionHandler(PlcNotFoundException.class)
    public ResponseEntity<StandardErrorResponse> handlePlcNotFoundException(PlcNotFoundException ex, WebRequest request) {
        log.warn("PLC not found: {}", ex.getMessage());
        StandardErrorResponse response = new StandardErrorResponse(
                HttpStatus.NOT_FOUND.value(),
                "Not Found",
                ex.getMessage(),
                request.getDescription(false).replace("uri=", "")
        );
        return new ResponseEntity<>(response, HttpStatus.NOT_FOUND);
    }

    @ExceptionHandler(AuxiliaryNotFoundException.class)
    public ResponseEntity<StandardErrorResponse> handleAuxiliaryNotFoundException(AuxiliaryNotFoundException ex, WebRequest request) {
        log.warn("Auxiliary not found: {}", ex.getMessage());
        StandardErrorResponse response = new StandardErrorResponse(
                HttpStatus.NOT_FOUND.value(),
                "Not Found",
                ex.getMessage(),
                request.getDescription(false).replace("uri=", "")
        );
        return new ResponseEntity<>(response, HttpStatus.NOT_FOUND);
    }

    @ExceptionHandler(Exception.class)
    public ResponseEntity<StandardErrorResponse> handleGlobalException(Exception ex, WebRequest request) {
        log.error("Unhandled exception: ", ex);
        StandardErrorResponse response = new StandardErrorResponse(
                HttpStatus.INTERNAL_SERVER_ERROR.value(),
                "Internal Server Error",
                "Ocurrió un error inesperado en el servidor",
                request.getDescription(false).replace("uri=", "")
        );
        return new ResponseEntity<>(response, HttpStatus.INTERNAL_SERVER_ERROR);
    }
}
