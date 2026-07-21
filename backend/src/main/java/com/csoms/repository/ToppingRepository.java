package com.csoms.repository;

import com.csoms.entity.Topping;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ToppingRepository extends JpaRepository<Topping, Long> {
  List<Topping> findByStatusOrderByNameAsc(String status);
}
