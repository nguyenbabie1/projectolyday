package com.csoms.service;

import com.csoms.dto.request.InventoryTransactionRequest;
import com.csoms.entity.Ingredient;
import com.csoms.entity.InventoryTransaction;
import com.csoms.entity.User;
import com.csoms.repository.IngredientRepository;
import com.csoms.repository.InventoryTransactionRepository;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class InventoryService {

  private final IngredientRepository ingredientRepository;
  private final InventoryTransactionRepository transactionRepository;

  public InventoryService(IngredientRepository ingredientRepository, InventoryTransactionRepository transactionRepository) {
    this.ingredientRepository = ingredientRepository;
    this.transactionRepository = transactionRepository;
  }

  @Transactional
  public void processTransaction(User staff, InventoryTransactionRequest request) {
    Ingredient ingredient = ingredientRepository.findById(request.ingredientId()).orElseThrow(() -> new IllegalArgumentException("Nguyên liệu không tồn tại"));
    BigDecimal newQuantity;
    if (request.transactionType().equalsIgnoreCase("IN")) {
      newQuantity = ingredient.getQuantity().add(request.quantity());
    } else if (request.transactionType().equalsIgnoreCase("OUT") || request.transactionType().equalsIgnoreCase("ADJUSTMENT")) {
      BigDecimal candidate = ingredient.getQuantity().subtract(request.quantity());
      if (candidate.compareTo(BigDecimal.ZERO) < 0) throw new IllegalArgumentException("Không được xuất vượt tồn kho");
      newQuantity = candidate;
    } else {
      throw new IllegalArgumentException("Loại giao dịch không hợp lệ");
    }
    ingredient.setQuantity(newQuantity);
    ingredientRepository.save(ingredient);
    InventoryTransaction transaction = InventoryTransaction.builder()
        .ingredient(ingredient)
        .staff(staff)
        .transactionType(request.transactionType())
        .quantity(request.quantity())
        .transactionDate(LocalDateTime.now())
        .note(request.note())
        .build();
    transactionRepository.save(transaction);
  }
}
