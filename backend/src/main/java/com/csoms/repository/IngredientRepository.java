package com.csoms.repository;

import com.csoms.entity.Ingredient;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

public interface IngredientRepository extends JpaRepository<Ingredient, Long> {
  List<Ingredient> findByStatus(String status);
}
