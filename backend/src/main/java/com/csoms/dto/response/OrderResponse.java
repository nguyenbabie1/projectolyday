package com.csoms.dto.response;

import com.csoms.entity.Order;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

public record OrderResponse(
    Long id,
    String orderCode,
    String orderType,
    String status,
    String paymentStatus,
    BigDecimal finalAmount,
    BigDecimal discountAmount,
    LocalDateTime createdAt,
    List<OrderItemResponse> items
) {
  public static OrderResponse from(Order order) {
    List<OrderItemResponse> items = order.getDetails() == null ? List.of()
        : order.getDetails().stream().map(OrderItemResponse::from).toList();
    return new OrderResponse(
        order.getId(), order.getOrderCode(), order.getOrderType(),
        order.getStatus(), order.getPaymentStatus(),
        order.getFinalAmount(), order.getDiscountAmount(),
        order.getCreatedAt(), items
    );
  }
}
