package com.csoms.repository;

import com.csoms.entity.Order;
import java.util.List;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

public interface OrderRepository extends JpaRepository<Order, Long> {
  Page<Order> findByStatus(String status, Pageable pageable);
  List<Order> findByCustomer_Id(Long customerId);
  Page<Order> findByCustomer_UsernameOrderByCreatedAtDesc(String username, Pageable pageable);
}
