package com.csoms.dto.response;

import com.csoms.entity.User;
import java.time.LocalDateTime;

public record UserResponse(
    Long id,
    String username,
    String fullName,
    String email,
    String phone,
    String status,
    String roleName,
    LocalDateTime createdAt
) {
  public static UserResponse from(User u) {
    return new UserResponse(
        u.getId(), u.getUsername(), u.getFullName(), u.getEmail(), u.getPhone(),
        u.getStatus(), u.getRole() != null ? u.getRole().getRoleName() : null,
        u.getCreatedAt()
    );
  }
}
