package com.csoms.dto.response;

import com.csoms.dto.response.DashboardResponse.TopProduct;
import java.util.List;

public record ReportResponse(java.math.BigDecimal revenue, Long orderCount, java.math.BigDecimal averageOrderValue, List<TopProduct> topProducts) {
}
