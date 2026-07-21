package com.csoms.entity;

import jakarta.persistence.*;
import lombok.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "inventory_transactions")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class InventoryTransaction {
  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;

  @ManyToOne
  @JoinColumn(name = "ingredient_id", nullable = false)
  private Ingredient ingredient;

  @ManyToOne
  @JoinColumn(name = "staff_id")
  private User staff;

  @Column(nullable = false, length = 20)
  private String transactionType;

  @Column(nullable = false, precision = 12, scale = 2)
  private BigDecimal quantity;

  @Column(nullable = false)
  private LocalDateTime transactionDate;

  @Column(length = 255)
  private String note;

  @PrePersist
  void onCreate() {
    if (this.transactionDate == null) this.transactionDate = LocalDateTime.now();
  }
}
