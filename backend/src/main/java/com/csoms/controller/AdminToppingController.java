package com.csoms.controller;

import com.csoms.dto.response.ToppingResponse;
import com.csoms.entity.Topping;
import com.csoms.exception.BadRequestException;
import com.csoms.repository.ToppingRepository;
import java.math.BigDecimal;
import java.util.List;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/admin/toppings")
public class AdminToppingController {

  private final ToppingRepository toppingRepository;

  public AdminToppingController(ToppingRepository toppingRepository) {
    this.toppingRepository = toppingRepository;
  }

  @GetMapping
  public List<ToppingResponse> list() {
    return toppingRepository.findAll().stream().map(ToppingResponse::from).toList();
  }

  @PostMapping
  public ResponseEntity<ToppingResponse> create(@RequestBody ToppingRequest req) {
    if (req.name() == null || req.name().isBlank()) throw new BadRequestException("Tên không được trống");
    Topping t = Topping.builder()
        .name(req.name().trim())
        .price(req.extraPrice() != null ? req.extraPrice() : BigDecimal.ZERO)
        .status(req.status() != null ? req.status() : "ACTIVE")
        .build();
    return ResponseEntity.ok(ToppingResponse.from(toppingRepository.save(t)));
  }

  @PutMapping("/{id}")
  public ResponseEntity<ToppingResponse> update(@PathVariable Long id, @RequestBody ToppingRequest req) {
    Topping t = toppingRepository.findById(id).orElseThrow(() -> new BadRequestException("Không tìm thấy topping"));
    if (req.name() != null && !req.name().isBlank()) t.setName(req.name().trim());
    if (req.extraPrice() != null) t.setPrice(req.extraPrice());
    if (req.status() != null) t.setStatus(req.status());
    return ResponseEntity.ok(ToppingResponse.from(toppingRepository.save(t)));
  }

  @DeleteMapping("/{id}")
  public ResponseEntity<Void> delete(@PathVariable Long id) {
    if (!toppingRepository.existsById(id)) throw new BadRequestException("Không tìm thấy topping");
    toppingRepository.deleteById(id);
    return ResponseEntity.noContent().build();
  }

  public record ToppingRequest(String name, BigDecimal extraPrice, String status) {}
}
