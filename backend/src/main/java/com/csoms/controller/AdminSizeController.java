package com.csoms.controller;

import com.csoms.dto.response.SizeResponse;
import com.csoms.entity.Size;
import com.csoms.exception.BadRequestException;
import com.csoms.repository.SizeRepository;
import java.math.BigDecimal;
import java.util.List;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/admin/sizes")
public class AdminSizeController {

  private final SizeRepository sizeRepository;

  public AdminSizeController(SizeRepository sizeRepository) {
    this.sizeRepository = sizeRepository;
  }

  @GetMapping
  public List<SizeResponse> list() {
    return sizeRepository.findAll().stream().map(SizeResponse::from).toList();
  }

  @PostMapping
  public ResponseEntity<SizeResponse> create(@RequestBody SizeRequest req) {
    if (req.name() == null || req.name().isBlank()) throw new BadRequestException("Tên không được trống");
    Size s = Size.builder()
        .name(req.name().trim())
        .extraPrice(req.extraPrice() != null ? req.extraPrice() : BigDecimal.ZERO)
        .status(req.status() != null ? req.status() : "ACTIVE")
        .build();
    return ResponseEntity.ok(SizeResponse.from(sizeRepository.save(s)));
  }

  @PutMapping("/{id}")
  public ResponseEntity<SizeResponse> update(@PathVariable Long id, @RequestBody SizeRequest req) {
    Size s = sizeRepository.findById(id).orElseThrow(() -> new BadRequestException("Không tìm thấy size"));
    if (req.name() != null && !req.name().isBlank()) s.setName(req.name().trim());
    if (req.extraPrice() != null) s.setExtraPrice(req.extraPrice());
    if (req.status() != null) s.setStatus(req.status());
    return ResponseEntity.ok(SizeResponse.from(sizeRepository.save(s)));
  }

  @DeleteMapping("/{id}")
  public ResponseEntity<Void> delete(@PathVariable Long id) {
    if (!sizeRepository.existsById(id)) throw new BadRequestException("Không tìm thấy size");
    sizeRepository.deleteById(id);
    return ResponseEntity.noContent().build();
  }

  public record SizeRequest(String name, BigDecimal extraPrice, String status) {}
}
