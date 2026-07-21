package com.csoms.entity;

import jakarta.persistence.*;
import lombok.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.Set;

@Entity
@Table(name = "orders")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Order {
  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;

  @ManyToOne
  @JoinColumn(name = "customer_id")
  private User customer;

  @ManyToOne
  @JoinColumn(name = "staff_id")
  private User staff;

  @ManyToOne
  @JoinColumn(name = "promotion_id")
  private Promotion promotion;

  @Column(nullable = false, unique = true, length = 50)
  private String orderCode;

  @Column(nullable = false, length = 20)
  private String orderType;

  @Column(nullable = false, length = 20)
  private String status;

  @Column(nullable = false, length = 20)
  private String paymentStatus;

  @Column(nullable = false, precision = 12, scale = 2)
  private BigDecimal finalAmount;

  @Column(nullable = false, precision = 12, scale = 2)
  private BigDecimal discountAmount;

  @Column(length = 255)
  private String deliveryAddress;

  @Column(length = 20)
  private String receiverPhone;

  @Column(length = 255)
  private String note;

  @Version
  private Long version;

  @Column(nullable = false, updatable = false)
  private LocalDateTime createdAt;

  @Column(nullable = false)
  private LocalDateTime updatedAt;

  @PrePersist
  void onCreate() {
    LocalDateTime now = LocalDateTime.now();
    if (this.createdAt == null) this.createdAt = now;
    if (this.updatedAt == null) this.updatedAt = now;
  }

  @PreUpdate
  void onUpdate() {
    this.updatedAt = LocalDateTime.now();
  }

  @OneToMany(mappedBy = "order", cascade = CascadeType.ALL, orphanRemoval = true)
  private Set<OrderDetail> details;
}
