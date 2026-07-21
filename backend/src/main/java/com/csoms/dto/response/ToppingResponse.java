package com.csoms.dto.response;

import com.csoms.entity.Topping;
import java.math.BigDecimal;

public record ToppingResponse(Long id, String name, BigDecimal price, String status) {
  public static ToppingResponse from(Topping t) {
    return new ToppingResponse(t.getId(), t.getName(), t.getPrice(), t.getStatus());
  }
}
