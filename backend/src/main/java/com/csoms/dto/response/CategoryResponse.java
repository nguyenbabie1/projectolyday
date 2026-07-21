package com.csoms.dto.response;

import com.csoms.entity.Category;
import java.time.LocalDateTime;

public record CategoryResponse(Long id, String name, String status, LocalDateTime createdAt) {
  public static CategoryResponse from(Category c) {
    return new CategoryResponse(c.getId(), c.getName(), c.getStatus(), c.getCreatedAt());
  }
}
