package com.csoms.dto.response;

import com.csoms.entity.Category;
import com.csoms.entity.Product;
import java.math.BigDecimal;

public record ProductResponse(Long id, String name, BigDecimal basePrice, String imageUrl, String status, CategoryResponse category) {
  public static ProductResponse from(Product product, Category category) {
    return new ProductResponse(product.getId(), product.getName(), product.getBasePrice(), product.getImageUrl(), product.getStatus(), new CategoryResponse(category.getId(), category.getName()));
  }

  public record CategoryResponse(Long id, String name) {
  }
}
