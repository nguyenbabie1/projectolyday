package com.csoms.service;

import com.csoms.dto.request.PromotionRequest;
import com.csoms.dto.response.PromotionResponse;
import com.csoms.entity.Promotion;
import com.csoms.repository.PromotionRepository;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import org.springframework.stereotype.Service;

@Service
public class PromotionService {

  private final PromotionRepository promotionRepository;

  public PromotionService(PromotionRepository promotionRepository) {
    this.promotionRepository = promotionRepository;
  }

  public Promotion validate(String code, BigDecimal orderTotal) {
    Promotion promotion = promotionRepository.findByCodeIgnoreCaseAndStatus(code, "ACTIVE")
        .orElseThrow(() -> new RuntimeException("Mã khuyến mãi không hợp lệ"));
    if (LocalDateTime.now().isBefore(promotion.getStartDate()) || LocalDateTime.now().isAfter(promotion.getEndDate())) {
      throw new RuntimeException("Mã khuyến mãi đã hết hạn");
    }
    if (promotion.getMinimumOrder() != null && orderTotal.compareTo(promotion.getMinimumOrder()) < 0) {
      throw new RuntimeException("Đơn chưa đủ điều kiện áp dụng mã");
    }
    return promotion;
  }

  public PromotionResponse create(PromotionRequest request) {
    Promotion promotion = Promotion.builder()
        .code(request.code())
        .discountType(request.discountType())
        .discountValue(request.discountValue())
        .minimumOrder(request.minimumOrder())
        .startDate(request.startDate())
        .endDate(request.endDate())
        .usageLimit(request.usageLimit())
        .usedCount(0L)
        .status("ACTIVE")
        .build();
    return PromotionResponse.from(promotionRepository.save(promotion));
  }
}
