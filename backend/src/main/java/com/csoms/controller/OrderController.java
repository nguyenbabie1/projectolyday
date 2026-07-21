package com.csoms.controller;

import com.csoms.dto.request.OrderCreateRequest;
import com.csoms.dto.response.OrderResponse;
import com.csoms.service.OrderService;
import jakarta.validation.Valid;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/orders")
public class OrderController {

  private final OrderService orderService;

  public OrderController(OrderService orderService) {
    this.orderService = orderService;
  }

  @GetMapping("/me")
  public ResponseEntity<Page<OrderResponse>> getMyOrders(Authentication auth, Pageable pageable) {
    return ResponseEntity.ok(orderService.getMyOrders(auth.getName(), pageable));
  }

  @GetMapping("/{id}")
  public ResponseEntity<OrderResponse> getOrderById(Authentication auth, @PathVariable Long id) {
    return ResponseEntity.ok(orderService.getOrderById(auth.getName(), id));
  }

  @PostMapping
  public ResponseEntity<OrderResponse> create(Authentication auth, @Valid @RequestBody OrderCreateRequest request) {
    return ResponseEntity.ok(orderService.createOrder(auth.getName(), request));
  }

  @PutMapping("/{id}/cancel")
  public ResponseEntity<OrderResponse> cancel(Authentication auth, @PathVariable Long id) {
    return ResponseEntity.ok(orderService.cancelOrder(auth.getName(), id));
  }
}
