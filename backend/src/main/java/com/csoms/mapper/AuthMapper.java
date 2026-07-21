package com.csoms.mapper;

import com.csoms.dto.response.AuthResponse;
import com.csoms.dto.response.UserResponse;
import com.csoms.entity.User;
import org.springframework.stereotype.Component;

@Component
public class AuthMapper {
  public AuthResponse toResponse(String token, User user) {
    return new AuthResponse(
        token,
        new UserResponse(
            user.getId(),
            user.getUsername(),
            user.getFullName(),
            user.getEmail(),
            user.getPhone(),
            user.getStatus(),
            user.getRole().getRoleName(),
            user.getCreatedAt()
        )
    );
  }
}
