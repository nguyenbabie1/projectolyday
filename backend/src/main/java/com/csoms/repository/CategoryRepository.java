package com.csoms.repository;

import com.csoms.entity.Category;
import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CategoryRepository extends JpaRepository<Category, Long> {
  Optional<Category> findByIdAndStatus(Long id, String status);
  List<Category> findByStatusOrderByNameAsc(String status);
}
