package com.csoms.controller;

import com.csoms.dto.response.PromotionResponse;
import com.csoms.entity.Promotion;
import com.csoms.service.PromotionService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/promotions")
public class PromotionController {

  private final PromotionService promotionService;

  public PromotionController(PromotionService promotionService) {
    this.promotionService = promotionService;
  }

  @GetMapping("/validate")
  public ResponseEntity<PromotionResponse> validate(@RequestParam String code, @RequestParam java.math.BigDecimal total) {
    Promotion promotion = promotionService.validate(code, total);
    return ResponseEntity.ok(PromotionResponse.from(promotion));
  }
}
