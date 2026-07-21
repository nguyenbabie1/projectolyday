package com.csoms.controller;

import com.csoms.dto.response.CategoryResponse;
import com.csoms.entity.Category;
import com.csoms.exception.BadRequestException;
import com.csoms.repository.CategoryRepository;
import java.util.List;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/admin/categories")
public class AdminCategoryController {

  private final CategoryRepository categoryRepository;

  public AdminCategoryController(CategoryRepository categoryRepository) {
    this.categoryRepository = categoryRepository;
  }

  @GetMapping
  public List<CategoryResponse> list() {
    return categoryRepository.findAll().stream().map(CategoryResponse::from).toList();
  }

  @PostMapping
  public ResponseEntity<CategoryResponse> create(@RequestBody CategoryRequest req) {
    if (req.name() == null || req.name().isBlank()) throw new BadRequestException("Tên không được trống");
    Category c = Category.builder()
        .name(req.name().trim())
        .status(req.status() != null ? req.status() : "ACTIVE")
        .build();
    return ResponseEntity.ok(CategoryResponse.from(categoryRepository.save(c)));
  }

  @PutMapping("/{id}")
  public ResponseEntity<CategoryResponse> update(@PathVariable Long id, @RequestBody CategoryRequest req) {
    Category c = categoryRepository.findById(id).orElseThrow(() -> new BadRequestException("Không tìm thấy danh mục"));
    if (req.name() != null && !req.name().isBlank()) c.setName(req.name().trim());
    if (req.status() != null) c.setStatus(req.status());
    return ResponseEntity.ok(CategoryResponse.from(categoryRepository.save(c)));
  }

  @DeleteMapping("/{id}")
  public ResponseEntity<Void> delete(@PathVariable Long id) {
    if (!categoryRepository.existsById(id)) throw new BadRequestException("Không tìm thấy danh mục");
    categoryRepository.deleteById(id);
    return ResponseEntity.noContent().build();
  }

  public record CategoryRequest(String name, String status) {}
}
