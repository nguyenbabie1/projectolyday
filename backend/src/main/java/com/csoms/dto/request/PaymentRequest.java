package com.csoms.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;

public record PaymentRequest(
    @NotNull(message = "Mã đơn không được để trống") Long orderId,
    @NotBlank(message = "Phương thức thanh toán không được để trống") String paymentMethod,
    @NotNull(message = "Số tiền không được để trống") @Positive(message = "Số tiền phải lớn hơn 0") java.math.BigDecimal amount,
    String transactionCode) {
}
