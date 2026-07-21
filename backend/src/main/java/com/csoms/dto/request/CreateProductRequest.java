package com.csoms.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import java.math.BigDecimal;

public record CreateProductRequest(
    @NotBlank(message = "Tên sản phẩm không được trống")
    @Size(max = 150, message = "Tên tối đa 150 ký tự")
    String name,

    @NotNull(message = "Giá không được trống")
    BigDecimal basePrice,

    String imageUrl,

    @NotNull(message = "Danh mục không được trống")
    Long categoryId,

    String status
) {
}
