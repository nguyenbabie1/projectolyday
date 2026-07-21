package com.csoms.dto.response;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

public record DashboardResponse(
    BigDecimal revenue,
    Long orderCount,
    BigDecimal averageOrderValue,
    Long customerCount,
    Long staffCount,
    Long productCount,
    Long lowStockCount,
    BigDecimal previousRevenue,
    Long previousOrderCount,
    List<TopProduct> topProducts,
    List<DailyRevenue> dailyRevenue,
    List<RecentOrder> recentOrders
) {

  public record TopProduct(Long productId, String productName, Long totalQuantity, BigDecimal totalRevenue) {}

  public record DailyRevenue(LocalDateTime date, BigDecimal revenue, Long orderCount) {}

  public record RecentOrder(Long id, String orderCode, String status, String paymentStatus, BigDecimal finalAmount, LocalDateTime createdAt, String customerName) {}
}