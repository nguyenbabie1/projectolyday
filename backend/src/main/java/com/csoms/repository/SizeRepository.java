package com.csoms.repository;

import com.csoms.entity.Size;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

public interface SizeRepository extends JpaRepository<Size, Long> {
  List<Size> findByStatusOrderByNameAsc(String status);
}
