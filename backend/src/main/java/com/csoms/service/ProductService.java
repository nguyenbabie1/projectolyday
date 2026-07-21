package com.csoms.service;

import com.csoms.dto.request.CreateProductRequest;
import com.csoms.dto.response.ProductResponse;
import com.csoms.entity.Category;
import com.csoms.entity.Product;
import com.csoms.exception.BadRequestException;
import com.csoms.repository.CategoryRepository;
import com.csoms.repository.ProductRepository;
import org.springframework.data.domain.*;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.util.StringUtils;

@Service
public class ProductService {

  private final ProductRepository productRepository;
  private final CategoryRepository categoryRepository;

  public ProductService(ProductRepository productRepository, CategoryRepository categoryRepository) {
    this.productRepository = productRepository;
    this.categoryRepository = categoryRepository;
  }

  public Page<ProductResponse> list(String keyword, Long categoryId, int page, int size) {
    Specification<Product> spec = Specification.where(null);
    if (StringUtils.hasText(keyword)) {
      spec = spec.and((root, query, cb) -> cb.like(cb.lower(root.get("name")), "%" + keyword.toLowerCase() + "%"));
    }
    if (categoryId != null) {
      spec = spec.and((root, query, cb) -> cb.equal(root.get("category").get("id"), categoryId));
    }
    Page<Product> products = productRepository.findAll(spec, PageRequest.of(page, size, Sort.by("createdAt").descending()));
    return products.map(this::toResponse);
  }

  public ProductResponse create(CreateProductRequest req) {
    Category category = categoryRepository.findById(req.categoryId())
        .orElseThrow(() -> new BadRequestException("Danh mục không tồn tại"));
    Product product = new Product();
    product.setCategory(category);
    product.setName(req.name());
    product.setBasePrice(req.basePrice());
    product.setImageUrl(req.imageUrl() != null ? req.imageUrl() : "");
    product.setStatus(req.status() != null ? req.status() : "ACTIVE");
    return toResponse(productRepository.save(product));
  }

  public ProductResponse update(Long id, CreateProductRequest req) {
    Product product = productRepository.findById(id)
        .orElseThrow(() -> new BadRequestException("Sản phẩm không tồn tại"));
    Category category = categoryRepository.findById(req.categoryId())
        .orElseThrow(() -> new BadRequestException("Danh mục không tồn tại"));
    product.setCategory(category);
    if (req.name() != null && !req.name().isBlank()) product.setName(req.name());
    if (req.basePrice() != null) product.setBasePrice(req.basePrice());
    if (req.imageUrl() != null) product.setImageUrl(req.imageUrl());
    if (req.status() != null) product.setStatus(req.status());
    return toResponse(productRepository.save(product));
  }

  public void delete(Long id) {
    if (!productRepository.existsById(id)) {
      throw new BadRequestException("Sản phẩm không tồn tại");
    }
    productRepository.deleteById(id);
  }

  private ProductResponse toResponse(Product product) {
    Category category = categoryRepository.findById(product.getCategory().getId()).orElseThrow();
    return ProductResponse.from(product, category);
  }
}
