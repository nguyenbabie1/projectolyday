package com.csoms.dto.response;

import com.csoms.entity.OrderDetail;
import java.math.BigDecimal;

public record OrderItemResponse(
    Long productId,
    String productName,
    Long sizeId,
    String sizeName,
    Integer quantity,
    BigDecimal unitPrice,
    BigDecimal totalPrice,
    String note
) {
  public static OrderItemResponse from(OrderDetail d) {
    return new OrderItemResponse(
        d.getProduct() == null ? null : d.getProduct().getId(),
        d.getProduct() == null ? "N/A" : d.getProduct().getName(),
        d.getSize() == null ? null : d.getSize().getId(),
        d.getSize() == null ? null : d.getSize().getName(),
        d.getQuantity(),
        d.getUnitPrice(),
        d.getTotalPrice(),
        d.getNote()
    );
  }
}
