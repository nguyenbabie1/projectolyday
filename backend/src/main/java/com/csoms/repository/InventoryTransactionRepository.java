package com.csoms.repository;

import com.csoms.entity.InventoryTransaction;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

public interface InventoryTransactionRepository extends JpaRepository<InventoryTransaction, Long> {
  List<InventoryTransaction> findByIngredient_IdOrderByTransactionDateDesc(Long ingredientId);
}
