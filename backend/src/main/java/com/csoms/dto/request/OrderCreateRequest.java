package com.csoms.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import java.math.BigDecimal;
import java.util.List;

public record OrderCreateRequest(
    @NotBlank(message = "Loại đơn không được để trống") String orderType,
    @NotEmpty(message = "Đơn phải có ít nhất một món") List<OrderItemRequest> items,
    String promotionCode,
    String deliveryAddress,
    String receiverPhone,
    String note) {

  public record OrderItemRequest(
      @NotNull(message = "Sản phẩm không được để trống") Long productId,
      Long sizeId,
      @NotNull(message = "Số lượng không được để trống") @Positive(message = "Số lượng phải lớn hơn 0") Integer quantity,
      String note,
      List<Long> toppingIds) {
  }
}
