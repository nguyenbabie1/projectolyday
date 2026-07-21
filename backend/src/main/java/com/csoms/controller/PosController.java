package com.csoms.controller;

import com.csoms.dto.response.OrderResponse;
import com.csoms.entity.User;
import com.csoms.repository.UserRepository;
import com.csoms.service.OrderService;
import jakarta.validation.Valid;
import java.util.Map;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/pos/orders")
public class PosController {

  private final OrderService orderService;
  private final UserRepository userRepository;

  public PosController(OrderService orderService, UserRepository userRepository) {
    this.orderService = orderService;
    this.userRepository = userRepository;
  }

  @PostMapping
  public ResponseEntity<OrderResponse> create(Authentication auth, @Valid @RequestBody com.csoms.dto.request.OrderCreateRequest request) {
    User staff = userRepository.findByUsername(auth.getName()).orElseThrow();
    return ResponseEntity.ok(orderService.createOrder(staff.getUsername(), request));
  }

  @GetMapping
  public ResponseEntity<Page<OrderResponse>> list(
      @RequestParam(required = false) String status,
      @RequestParam(required = false) String keyword,
      Pageable pageable) {
    return ResponseEntity.ok(orderService.listAllForStaff(status, keyword, pageable));
  }

  @GetMapping("/{id}")
  public ResponseEntity<OrderResponse> detail(@PathVariable Long id) {
    return ResponseEntity.ok(orderService.getOrderByIdPublic(id));
  }

  @PutMapping("/{id}/accept")
  public ResponseEntity<OrderResponse> accept(Authentication auth, @PathVariable Long id) {
    return ResponseEntity.ok(orderService.acceptOrder(auth.getName(), id));
  }

  @PutMapping("/{id}/status")
  public ResponseEntity<OrderResponse> updateStatus(
      @PathVariable Long id,
      @RequestBody Map<String, String> body) {
    String status = body == null ? null : body.get("status");
    return ResponseEntity.ok(orderService.updateStatus(id, status));
  }
}