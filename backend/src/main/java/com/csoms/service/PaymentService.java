package com.csoms.service;

import com.csoms.entity.Order;
import com.csoms.entity.Payment;
import com.csoms.repository.OrderRepository;
import com.csoms.repository.PaymentRepository;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class PaymentService {

  private final OrderRepository orderRepository;
  private final PaymentRepository paymentRepository;

  public PaymentService(OrderRepository orderRepository, PaymentRepository paymentRepository) {
    this.orderRepository = orderRepository;
    this.paymentRepository = paymentRepository;
  }

  @Transactional
  public Payment create(Long orderId, String method, BigDecimal amount, String transactionCode) {
    Order order = orderRepository.findById(orderId).orElseThrow(() -> new IllegalArgumentException("Đơn không tồn tại"));
    if (amount.compareTo(order.getFinalAmount()) != 0) {
      throw new IllegalArgumentException("Số tiền thanh toán không khớp");
    }
    Payment payment = Payment.builder()
        .order(order)
        .paymentMethod(method)
        .amount(amount)
        .transactionCode(transactionCode)
        .status("SUCCESS")
        .paymentDate(LocalDateTime.now())
        .build();
    order.setPaymentStatus("PAID");
    order.setStatus("CONFIRMED");
    orderRepository.save(order);
    return paymentRepository.save(payment);
  }
}
