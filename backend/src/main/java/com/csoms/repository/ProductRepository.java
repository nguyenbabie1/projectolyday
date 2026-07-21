package com.csoms.repository;

import com.csoms.entity.Product;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;

public interface ProductRepository extends JpaRepository<Product, Long>, JpaSpecificationExecutor<Product> {
  List<Product> findByCategory_IdAndStatus(Long categoryId, String status);
  List<Product> findByStatus(String status);
}
