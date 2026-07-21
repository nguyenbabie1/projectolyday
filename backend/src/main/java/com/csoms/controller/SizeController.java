package com.csoms.controller;

import com.csoms.dto.response.SizeResponse;
import com.csoms.repository.SizeRepository;
import java.util.List;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/v1/sizes")
public class SizeController {

  private final SizeRepository sizeRepository;

  public SizeController(SizeRepository sizeRepository) {
    this.sizeRepository = sizeRepository;
  }

  @GetMapping
  public List<SizeResponse> list() {
    return sizeRepository.findByStatusOrderByNameAsc("ACTIVE")
        .stream().map(SizeResponse::from).toList();
  }
}
