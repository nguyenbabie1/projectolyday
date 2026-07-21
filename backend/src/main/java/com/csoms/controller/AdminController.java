package com.csoms.controller;

import com.csoms.dto.request.CreateProductRequest;
import com.csoms.dto.request.CreateStaffRequest;
import com.csoms.dto.request.UpdateStaffRequest;
import com.csoms.dto.response.ProductResponse;
import com.csoms.dto.response.UserResponse;
import com.csoms.service.ProductService;
import com.csoms.service.StaffService;
import org.springframework.data.domain.Page;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/admin")
public class AdminController {

  private final StaffService staffService;
  private final ProductService productService;

  public AdminController(StaffService staffService, ProductService productService) {
    this.staffService = staffService;
    this.productService = productService;
  }

  // ── Staff ──────────────────────────────────────────────────────────

  @GetMapping("/staff")
  public ResponseEntity<Page<UserResponse>> listStaff(
      @RequestParam(required = false, defaultValue = "") String keyword,
      @RequestParam(defaultValue = "0") int page,
      @RequestParam(defaultValue = "10") int size) {
    return ResponseEntity.ok(staffService.list(keyword, page, size));
  }

  @PostMapping("/staff")
  public ResponseEntity<UserResponse> createStaff(@RequestBody CreateStaffRequest req) {
    return ResponseEntity.ok(staffService.create(req));
  }

  @PutMapping("/staff/{id}")
  public ResponseEntity<UserResponse> updateStaff(@PathVariable Long id, @RequestBody UpdateStaffRequest req) {
    return ResponseEntity.ok(staffService.update(id, req));
  }

  @PutMapping("/staff/{id}/status")
  public ResponseEntity<Void> toggleStaffStatus(@PathVariable Long id) {
    staffService.toggleStatus(id);
    return ResponseEntity.ok().build();
  }

  // ── Products ───────────────────────────────────────────────────────

  @GetMapping("/products")
  public ResponseEntity<Page<ProductResponse>> adminListProducts(
      @RequestParam(required = false) String keyword,
      @RequestParam(required = false) Long categoryId,
      @RequestParam(defaultValue = "0") int page,
      @RequestParam(defaultValue = "10") int size) {
    return ResponseEntity.ok(productService.list(keyword, categoryId, page, size));
  }

  @PostMapping("/products")
  public ResponseEntity<ProductResponse> createProduct(@RequestBody CreateProductRequest req) {
    return ResponseEntity.ok(productService.create(req));
  }

  @PutMapping("/products/{id}")
  public ResponseEntity<ProductResponse> updateProduct(@PathVariable Long id, @RequestBody CreateProductRequest req) {
    return ResponseEntity.ok(productService.update(id, req));
  }

  @DeleteMapping("/products/{id}")
  public ResponseEntity<Void> deleteProduct(@PathVariable Long id) {
    productService.delete(id);
    return ResponseEntity.noContent().build();
  }
}
