package com.csoms.repository;

import com.csoms.entity.Payment;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface PaymentRepository extends JpaRepository<Payment, Long> {
  Optional<Payment> findByOrder_IdAndStatus(Long orderId, String status);
}
