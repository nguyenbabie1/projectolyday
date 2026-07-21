package com.csoms.dto.response;

import com.csoms.entity.Promotion;
import java.math.BigDecimal;
import java.time.LocalDateTime;

public record PromotionResponse(Long id, String code, String discountType, BigDecimal discountValue, BigDecimal minimumOrder, LocalDateTime startDate, LocalDateTime endDate, Long usageLimit, Long usedCount, String status) {
  public static PromotionResponse from(Promotion promotion) {
    return new PromotionResponse(promotion.getId(), promotion.getCode(), promotion.getDiscountType(), promotion.getDiscountValue(), promotion.getMinimumOrder(), promotion.getStartDate(), promotion.getEndDate(), promotion.getUsageLimit(), promotion.getUsedCount(), promotion.getStatus());
  }
}
