package com.csoms.dto.response;

import com.csoms.entity.Size;
import java.math.BigDecimal;

public record SizeResponse(Long id, String name, BigDecimal extraPrice, String status) {
  public static SizeResponse from(Size s) {
    return new SizeResponse(s.getId(), s.getName(), s.getExtraPrice(), s.getStatus());
  }
}
