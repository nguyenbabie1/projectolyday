package com.csoms.controller;

import com.csoms.dto.request.PaymentRequest;
import com.csoms.entity.Payment;
import com.csoms.service.PaymentService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/payments")
public class PaymentController {

  private final PaymentService paymentService;

  public PaymentController(PaymentService paymentService) {
    this.paymentService = paymentService;
  }

  @PostMapping
  public ResponseEntity<Payment> create(@Valid @RequestBody PaymentRequest request) {
    return ResponseEntity.ok(paymentService.create(request.orderId(), request.paymentMethod(), request.amount(), request.transactionCode()));
  }
}
