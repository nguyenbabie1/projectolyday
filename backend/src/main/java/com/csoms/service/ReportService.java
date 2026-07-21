package com.csoms.service;

import com.csoms.dto.response.DashboardResponse;
import com.csoms.dto.response.DashboardResponse.DailyRevenue;
import com.csoms.dto.response.DashboardResponse.RecentOrder;
import com.csoms.dto.response.ReportResponse;
import com.csoms.entity.Ingredient;
import com.csoms.entity.Order;
import com.csoms.entity.OrderDetail;
import com.csoms.entity.Product;
import com.csoms.repository.IngredientRepository;
import com.csoms.repository.OrderRepository;
import com.csoms.repository.RoleRepository;
import com.csoms.repository.UserRepository;
import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;
import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class ReportService {

  private final OrderRepository orderRepository;
  private final IngredientRepository ingredientRepository;
  private final UserRepository userRepository;
  private final RoleRepository roleRepository;

  @PersistenceContext
  private EntityManager em;

  public ReportService(OrderRepository orderRepository,
      IngredientRepository ingredientRepository, UserRepository userRepository, RoleRepository roleRepository) {
    this.orderRepository = orderRepository;
    this.ingredientRepository = ingredientRepository;
    this.userRepository = userRepository;
    this.roleRepository = roleRepository;
  }

  @Transactional(readOnly = true)
  public ReportResponse revenue(String range) {
    TimeWindow window = resolveWindow(range);
    return computeReport(window.from, window.to);
  }

  @Transactional(readOnly = true)
  public DashboardResponse dashboard(String range) {
    TimeWindow current = resolveWindow(range);
    TimeWindow previous = previousWindow(current);

    ReportResponse currentReport = computeReport(current.from, current.to);
    ReportResponse previousReport = computeReport(previous.from, previous.to);

    long customerCount = userRepository.count();
    long staffCount = countStaff();
    long productCount = countProducts();
    long lowStock = countLowStock();

    List<DailyRevenue> series = buildDailySeries(current.from, current.to);
    List<RecentOrder> recent = recentOrders(5);

    return new DashboardResponse(
        currentReport.revenue(),
        currentReport.orderCount(),
        currentReport.averageOrderValue(),
        customerCount,
        staffCount,
        productCount,
        lowStock,
        previousReport.revenue() == null ? BigDecimal.ZERO : previousReport.revenue(),
        previousReport.orderCount() == null ? 0L : previousReport.orderCount(),
        currentReport.topProducts(),
        series,
        recent
    );
  }

  private ReportResponse computeReport(LocalDateTime from, LocalDateTime to) {
    List<Order> orders = orderRepository.findAll().stream()
        .filter(o -> o.getCreatedAt() != null && !o.getCreatedAt().isBefore(from) && !o.getCreatedAt().isAfter(to))
        .toList();

    BigDecimal revenue = BigDecimal.ZERO;
    for (Order o : orders) {
      if ("CONFIRMED".equals(o.getStatus()) || "COMPLETED".equals(o.getStatus())) {
        revenue = revenue.add(o.getFinalAmount() == null ? BigDecimal.ZERO : o.getFinalAmount());
      }
    }
    long count = orders.stream()
        .filter(o -> "CONFIRMED".equals(o.getStatus()) || "COMPLETED".equals(o.getStatus()))
        .count();
    BigDecimal avg = count == 0 ? BigDecimal.ZERO
        : revenue.divide(BigDecimal.valueOf(count), 2, RoundingMode.HALF_UP);

    Map<Long, TopAgg> agg = new HashMap<>();
    for (Order o : orders) {
      if (o.getDetails() == null) continue;
      for (OrderDetail d : o.getDetails()) {
        Product p = d.getProduct();
        if (p == null || p.getId() == null) continue;
        TopAgg a = agg.computeIfAbsent(p.getId(), id -> new TopAgg(p.getId(), p.getName()));
        a.quantity += d.getQuantity() == null ? 0 : d.getQuantity();
        a.revenue = a.revenue.add(d.getTotalPrice() == null ? BigDecimal.ZERO : d.getTotalPrice());
      }
    }
    List<DashboardResponse.TopProduct> top = agg.values().stream()
        .sorted((x, y) -> Long.compare(y.quantity, x.quantity))
        .limit(5)
        .map(a -> new DashboardResponse.TopProduct(a.id, a.name, a.quantity, a.revenue))
        .toList();

    return new ReportResponse(revenue, count, avg, top);
  }

  private List<DailyRevenue> buildDailySeries(LocalDateTime from, LocalDateTime to) {
    Map<LocalDate, DailyAgg> byDay = new HashMap<>();
    for (Order o : orderRepository.findAll()) {
      LocalDateTime ct = o.getCreatedAt();
      if (ct == null || ct.isBefore(from) || ct.isAfter(to)) continue;
      if (!"CONFIRMED".equals(o.getStatus()) && !"COMPLETED".equals(o.getStatus())) continue;
      LocalDate d = ct.toLocalDate();
      DailyAgg a = byDay.computeIfAbsent(d, k -> new DailyAgg());
      a.revenue = a.revenue.add(o.getFinalAmount() == null ? BigDecimal.ZERO : o.getFinalAmount());
      a.count++;
    }
    List<DailyRevenue> out = new ArrayList<>();
    for (Map.Entry<LocalDate, DailyAgg> e : byDay.entrySet()) {
      out.add(new DailyRevenue(e.getKey().atStartOfDay(), e.getValue().revenue, e.getValue().count));
    }
    out.sort((x, y) -> x.date().compareTo(y.date()));
    return out;
  }

  private List<RecentOrder> recentOrders(int limit) {
    List<RecentOrder> out = new ArrayList<>();
    List<Order> all = orderRepository.findAll();
    all.sort((a, b) -> {
      LocalDateTime x = a.getCreatedAt();
      LocalDateTime y = b.getCreatedAt();
      if (x == null && y == null) return 0;
      if (x == null) return 1;
      if (y == null) return -1;
      return y.compareTo(x);
    });
    int n = Math.min(limit, all.size());
    for (int i = 0; i < n; i++) {
      Order o = all.get(i);
      String cust = o.getCustomer() == null ? null
          : (o.getCustomer().getFullName() != null ? o.getCustomer().getFullName() : o.getCustomer().getUsername());
      out.add(new RecentOrder(
          o.getId(),
          o.getOrderCode(),
          o.getStatus(),
          o.getPaymentStatus(),
          o.getFinalAmount() == null ? BigDecimal.ZERO : o.getFinalAmount(),
          o.getCreatedAt(),
          cust
      ));
    }
    return out;
  }

  private long countStaff() {
    try {
      Long staffRoleId = roleRepository.findByRoleNameIgnoreCase("STAFF")
          .map(r -> r.getId())
          .orElse(null);
      if (staffRoleId == null) return 0L;
      Number n = (Number) em.createQuery("select count(u) from User u where u.role.id = :rid")
          .setParameter("rid", staffRoleId).getSingleResult();
      return n == null ? 0L : n.longValue();
    } catch (Exception e) {
      return 0L;
    }
  }

  private long countProducts() {
    try {
      Number n = (Number) em.createQuery("select count(p) from Product p").getSingleResult();
      return n == null ? 0L : n.longValue();
    } catch (Exception e) {
      return 0L;
    }
  }

  private long countLowStock() {
    int total = 0;
    for (Ingredient ing : ingredientRepository.findAll()) {
      if (ing.getQuantity() != null && ing.getMinimumQuantity() != null
          && ing.getQuantity().compareTo(ing.getMinimumQuantity()) <= 0) {
        total++;
      }
    }
    return total;
  }

  private TimeWindow resolveWindow(String range) {
    LocalDate today = LocalDate.now();
    LocalDateTime from;
    LocalDateTime to = LocalDateTime.of(today, LocalTime.MAX);
    String r = range == null ? "DAY" : range.toUpperCase();
    switch (r) {
      case "WEEK":
        from = LocalDateTime.of(today.minusDays(6), LocalTime.MIN);
        break;
      case "MONTH":
        from = LocalDateTime.of(today.withDayOfMonth(1), LocalTime.MIN);
        break;
      case "YEAR":
        from = LocalDateTime.of(today.withDayOfYear(1), LocalTime.MIN);
        break;
      case "DAY":
      default:
        from = LocalDateTime.of(today, LocalTime.MIN);
        break;
    }
    return new TimeWindow(from, to);
  }

  private TimeWindow previousWindow(TimeWindow current) {
    long days = java.time.Duration.between(current.from.toLocalDate().atStartOfDay(), current.to.toLocalDate().atStartOfDay()).toDays() + 1;
    if (days <= 0) days = 1;
    LocalDateTime prevTo = current.from.minusSeconds(1);
    LocalDateTime prevFrom = prevTo.minusDays(days - 1).with(LocalTime.MIN);
    return new TimeWindow(prevFrom, prevTo);
  }

  private static class TimeWindow {
    final LocalDateTime from;
    final LocalDateTime to;
    TimeWindow(LocalDateTime from, LocalDateTime to) { this.from = from; this.to = to; }
  }

  private static class TopAgg {
    Long id;
    String name;
    long quantity = 0;
    BigDecimal revenue = BigDecimal.ZERO;
    TopAgg(Long id, String name) { this.id = id; this.name = name; }
  }

  private static class DailyAgg {
    BigDecimal revenue = BigDecimal.ZERO;
    long count = 0;
  }
}
