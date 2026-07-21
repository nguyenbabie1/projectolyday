package com.csoms.dto.request;

import jakarta.validation.constraints.NotNull;
import java.math.BigDecimal;

public record UpdateProductRequest(
    String name,
    BigDecimal basePrice,
    String imageUrl,
    Long categoryId,
    String status
) {
}
