package com.csoms.exception;

import java.time.LocalDateTime;
import java.util.List;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

@RestControllerAdvice
public class GlobalExceptionHandler {

  @ExceptionHandler(MethodArgumentNotValidException.class)
  public ResponseEntity<ApiError> handleValidation(MethodArgumentNotValidException ex) {
    List<String> errors = ex.getBindingResult().getFieldErrors().stream()
        .map(err -> err.getField() + " " + err.getDefaultMessage())
        .toList();
    return ResponseEntity.status(HttpStatus.BAD_REQUEST)
        .body(new ApiError(HttpStatus.BAD_REQUEST.value(), "ERR-006", "Dữ liệu không hợp lệ", errors, LocalDateTime.now(), ex.getStackTrace()[0].toString()));
  }

  @ExceptionHandler(ConflictException.class)
  public ResponseEntity<ApiError> handleConflict(ConflictException ex) {
    return ResponseEntity.status(HttpStatus.CONFLICT)
        .body(new ApiError(HttpStatus.CONFLICT.value(), "ERR-409", ex.getMessage(), null, LocalDateTime.now(), null));
  }

  @ExceptionHandler(ForbiddenException.class)
  public ResponseEntity<ApiError> handleForbidden(ForbiddenException ex) {
    return ResponseEntity.status(HttpStatus.FORBIDDEN)
        .body(new ApiError(HttpStatus.FORBIDDEN.value(), "ERR-403", ex.getMessage(), null, LocalDateTime.now(), null));
  }

  @ExceptionHandler(BadRequestException.class)
  public ResponseEntity<ApiError> handleBadRequest(BadRequestException ex) {
    return ResponseEntity.status(HttpStatus.BAD_REQUEST)
        .body(new ApiError(HttpStatus.BAD_REQUEST.value(), "ERR-400", ex.getMessage(), null, LocalDateTime.now(), null));
  }

  @ExceptionHandler(DataIntegrityViolationException.class)
  public ResponseEntity<ApiError> handleDataIntegrity(DataIntegrityViolationException ex) {
    String root = ex.getMostSpecificCause().getMessage();
    String message = "Dữ liệu đã tồn tại hoặc vi phạm ràng buộc.";
    if (root != null) {
      if (root.contains("users.username") || root.contains("uk_users_username") || root.contains("'username'")) {
        message = "Tên đăng nhập đã tồn tại.";
      } else if (root.contains("users.email")) {
        message = "Email đã được sử dụng.";
      } else if (root.contains("users.phone")) {
        message = "Số điện thoại đã được sử dụng.";
      } else if (root.contains("categories.name") || root.contains("categories.uk_name")) {
        message = "Tên danh mục đã tồn tại.";
      } else if (root.contains("sizes.name")) {
        message = "Tên size đã tồn tại.";
      } else if (root.contains("toppings.name")) {
        message = "Tên topping đã tồn tại.";
      } else if (root.contains("promotions.code")) {
        message = "Mã khuyến mãi đã tồn tại.";
      } else if (root.contains("orders.order_code")) {
        message = "Mã đơn hàng đã tồn tại.";
      }
    }
    return ResponseEntity.status(HttpStatus.CONFLICT)
        .body(new ApiError(HttpStatus.CONFLICT.value(), "ERR-409", message, null, LocalDateTime.now(), null));
  }

  @ExceptionHandler(RuntimeException.class)
  public ResponseEntity<ApiError> handleRuntime(RuntimeException ex) {
    return ResponseEntity.status(HttpStatus.BAD_REQUEST)
        .body(new ApiError(HttpStatus.BAD_REQUEST.value(), "ERR-006", ex.getMessage(), null, LocalDateTime.now(), null));
  }

  public record ApiError(int status, String code, String message, List<String> errors, java.time.LocalDateTime timestamp, String path) {}
}
