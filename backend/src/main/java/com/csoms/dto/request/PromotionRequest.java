package com.csoms.dto.request;

import jakarta.validation.constraints.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;

public record PromotionRequest(
    @NotBlank(message = "Mã khuyến mãi không được để trống") String code,
    @NotBlank(message = "Loại giảm không được để trống") String discountType,
    @NotNull(message = "Giá trị giảm không được để trống") BigDecimal discountValue,
    BigDecimal minimumOrder,
    @NotNull(message = "Ngày bắt đầu không được để trống") LocalDateTime startDate,
    @NotNull(message = "Ngày kết thúc không được để trống") LocalDateTime endDate,
    Long usageLimit) {
}
