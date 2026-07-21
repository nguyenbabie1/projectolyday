package com.csoms.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import java.math.BigDecimal;

public record InventoryTransactionRequest(
    @NotNull(message = "Nguyên liệu không được để trống") Long ingredientId,
    @NotBlank(message = "Loại giao dịch không được để trống") String transactionType,
    @NotNull(message = "Số lượng không được để trống") @Positive(message = "Số lượng phải lớn hơn 0") BigDecimal quantity,
    String note) {
}
