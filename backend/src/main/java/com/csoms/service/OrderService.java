package com.csoms.service;

import com.csoms.dto.request.OrderCreateRequest;
import com.csoms.dto.response.OrderResponse;
import com.csoms.entity.*;
import com.csoms.exception.BadRequestException;
import com.csoms.exception.ForbiddenException;
import com.csoms.repository.*;
import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDateTime;
import java.util.*;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageImpl;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class OrderService {

  private final OrderRepository orderRepository;
  private final UserRepository userRepository;
  private final ProductRepository productRepository;
  private final SizeRepository sizeRepository;
  private final ToppingRepository toppingRepository;
  private final PromotionRepository promotionRepository;
  private final PromotionService promotionService;

  public OrderService(OrderRepository orderRepository, UserRepository userRepository,
                      ProductRepository productRepository, SizeRepository sizeRepository,
                      ToppingRepository toppingRepository, PromotionRepository promotionRepository,
                      PromotionService promotionService) {
    this.orderRepository = orderRepository;
    this.userRepository = userRepository;
    this.productRepository = productRepository;
    this.sizeRepository = sizeRepository;
    this.toppingRepository = toppingRepository;
    this.promotionRepository = promotionRepository;
    this.promotionService = promotionService;
  }

  @Transactional
  public OrderResponse createOrder(String username, OrderCreateRequest request) {
    User customer = userRepository.findByUsername(username)
        .orElseThrow(() -> new BadRequestException("Không tìm thấy tài khoản"));

    if (request.items() == null || request.items().isEmpty()) {
      throw new BadRequestException("Đơn phải có ít nhất một món");
    }

    List<OrderDetail> details = new ArrayList<>();
    BigDecimal itemsTotal = BigDecimal.ZERO;

    for (OrderCreateRequest.OrderItemRequest itemReq : request.items()) {
      Product product = productRepository.findById(itemReq.productId())
          .orElseThrow(() -> new BadRequestException("Không tìm thấy sản phẩm: " + itemReq.productId()));

      if (itemReq.quantity() == null || itemReq.quantity() <= 0) {
        throw new BadRequestException("Số lượng phải lớn hơn 0");
      }

      BigDecimal unitPrice = product.getBasePrice();
      Size size = null;
      if (itemReq.sizeId() != null) {
        size = sizeRepository.findById(itemReq.sizeId()).orElse(null);
        if (size != null) {
          unitPrice = unitPrice.add(size.getExtraPrice());
        }
      }

      BigDecimal toppingTotal = BigDecimal.ZERO;
      if (itemReq.toppingIds() != null && !itemReq.toppingIds().isEmpty()) {
        List<Topping> toppings = toppingRepository.findAllById(itemReq.toppingIds());
        for (Topping t : toppings) {
          toppingTotal = toppingTotal.add(t.getPrice());
        }
      }

      BigDecimal linePrice = unitPrice.add(toppingTotal)
          .multiply(BigDecimal.valueOf(itemReq.quantity()));
      itemsTotal = itemsTotal.add(linePrice);

      OrderDetail detail = OrderDetail.builder()
          .product(product)
          .size(size)
          .quantity(itemReq.quantity())
          .unitPrice(unitPrice.add(toppingTotal))
          .totalPrice(linePrice)
          .note(itemReq.note())
          .build();
      details.add(detail);
    }

    Promotion promotion = null;
    BigDecimal discount = BigDecimal.ZERO;
    if (request.promotionCode() != null && !request.promotionCode().isBlank()) {
      promotion = promotionService.validate(request.promotionCode(), itemsTotal);
      if (promotion.getDiscountType().equalsIgnoreCase("PERCENTAGE")) {
        discount = itemsTotal.multiply(promotion.getDiscountValue())
            .divide(BigDecimal.valueOf(100), 2, RoundingMode.HALF_UP);
      } else {
        discount = promotion.getDiscountValue();
      }
      promotion.setUsedCount(promotion.getUsedCount() + 1);
    }

    BigDecimal finalAmount = itemsTotal.subtract(discount).max(BigDecimal.ZERO);

    Order order = Order.builder()
        .customer(customer)
        .orderCode("ORD-" + UUID.randomUUID().toString().substring(0, 8).toUpperCase())
        .orderType(request.orderType())
        .status("PENDING")
        .paymentStatus("UNPAID")
        .finalAmount(finalAmount)
        .discountAmount(discount)
        .deliveryAddress(request.deliveryAddress())
        .receiverPhone(request.receiverPhone())
        .note(request.note())
        .promotion(promotion)
        .build();

    order.setDetails(new HashSet<>(details));
    for (OrderDetail d : details) {
      d.setOrder(order);
    }

    return OrderResponse.from(orderRepository.save(order));
  }

  @Transactional(readOnly = true)
  public Page<OrderResponse> getMyOrders(String username, Pageable pageable) {
    return orderRepository.findByCustomer_UsernameOrderByCreatedAtDesc(username, pageable).map(OrderResponse::from);
  }

  @Transactional(readOnly = true)
  public OrderResponse getOrderById(String username, Long orderId) {
    Order order = orderRepository.findById(orderId)
        .orElseThrow(() -> new BadRequestException("Không tìm thấy đơn hàng"));
    if (!order.getCustomer().getUsername().equals(username)) {
      throw new ForbiddenException("Bạn không có quyền xem đơn hàng này");
    }
    return OrderResponse.from(order);
  }

  @Transactional
  public OrderResponse cancelOrder(String username, Long orderId) {
    Order order = orderRepository.findById(orderId)
        .orElseThrow(() -> new BadRequestException("Không tìm thấy đơn hàng"));
    if (!order.getCustomer().getUsername().equals(username)) {
      throw new ForbiddenException("Bạn không có quyền hủy đơn hàng này");
    }
    if ("CANCELLED".equals(order.getStatus()) || "COMPLETED".equals(order.getStatus())) {
      throw new BadRequestException("Đơn hàng không thể hủy ở trạng thái hiện tại");
    }
    order.setStatus("CANCELLED");
    if (order.getPromotion() != null && order.getPromotion().getUsedCount() > 0) {
      order.getPromotion().setUsedCount(order.getPromotion().getUsedCount() - 1);
    }
    return OrderResponse.from(orderRepository.save(order));
  }

  @Transactional(readOnly = true)
  public OrderResponse getOrderByIdPublic(Long orderId) {
    Order order = orderRepository.findById(orderId)
        .orElseThrow(() -> new BadRequestException("Không tìm thấy đơn hàng"));
    return OrderResponse.from(order);
  }

  // ── Staff operations ────────────────────────────────────────────────

  @Transactional(readOnly = true)
  public Page<OrderResponse> listAllForStaff(String status, String keyword, Pageable pageable) {
    List<Order> all = orderRepository.findAll();
    List<Order> filtered = all.stream()
        .filter(o -> status == null || status.isBlank() || status.equalsIgnoreCase(o.getStatus()))
        .filter(o -> {
          if (keyword == null || keyword.isBlank()) return true;
          String k = keyword.toLowerCase();
          boolean matchCode = o.getOrderCode() != null && o.getOrderCode().toLowerCase().contains(k);
          boolean matchCust = o.getCustomer() != null && (
              (o.getCustomer().getFullName() != null && o.getCustomer().getFullName().toLowerCase().contains(k))
              || (o.getCustomer().getUsername() != null && o.getCustomer().getUsername().toLowerCase().contains(k))
          );
          return matchCode || matchCust;
        })
        .sorted((a, b) -> {
          LocalDateTime x = a.getCreatedAt();
          LocalDateTime y = b.getCreatedAt();
          if (x == null && y == null) return 0;
          if (x == null) return 1;
          if (y == null) return -1;
          return y.compareTo(x);
        })
        .toList();
    int total = filtered.size();
    int pageSize = pageable.getPageSize();
    int pageNumber = pageable.getPageNumber();
    int start = Math.min(pageNumber * pageSize, total);
    int end = Math.min(start + pageSize, total);
    List<OrderResponse> slice = filtered.subList(start, end).stream().map(OrderResponse::from).toList();
    return new PageImpl<>(slice, pageable, total);
  }

  @Transactional
  public OrderResponse acceptOrder(String staffUsername, Long orderId) {
    Order order = orderRepository.findById(orderId)
        .orElseThrow(() -> new BadRequestException("Không tìm thấy đơn hàng"));
    if (!"PENDING".equals(order.getStatus())) {
      throw new BadRequestException("Chỉ nhận đơn ở trạng thái Chờ xác nhận");
    }
    User staff = userRepository.findByUsername(staffUsername)
        .orElseThrow(() -> new BadRequestException("Không tìm thấy nhân viên"));
    order.setStatus("CONFIRMED");
    order.setStaff(staff);
    return OrderResponse.from(orderRepository.save(order));
  }

  @Transactional
  public OrderResponse updateStatus(Long orderId, String status) {
    Order order = orderRepository.findById(orderId)
        .orElseThrow(() -> new BadRequestException("Không tìm thấy đơn hàng"));
    String current = order.getStatus();
    if (!isValidTransition(current, status)) {
      throw new BadRequestException("Không thể chuyển từ '" + current + "' sang '" + status + "'");
    }
    order.setStatus(status);
    return OrderResponse.from(orderRepository.save(order));
  }

  private boolean isValidTransition(String from, String to) {
    if (to == null) return false;
    String t = to.toUpperCase();
    String f = from == null ? "" : from.toUpperCase();
    if ("CANCELLED".equals(t)) {
      return "PENDING".equals(f) || "CONFIRMED".equals(f) || "PREPARING".equals(f);
    }
    switch (f) {
      case "PENDING":   return "CONFIRMED".equals(t);
      case "CONFIRMED": return "PREPARING".equals(t) || "READY".equals(t);
      case "PREPARING": return "READY".equals(t);
      case "READY":     return "COMPLETED".equals(t);
      default: return false;
    }
  }
}
