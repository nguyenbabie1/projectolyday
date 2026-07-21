package com.csoms.controller;

import com.csoms.dto.response.ToppingResponse;
import com.csoms.repository.ToppingRepository;
import java.util.List;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/v1/toppings")
public class ToppingController {

  private final ToppingRepository toppingRepository;

  public ToppingController(ToppingRepository toppingRepository) {
    this.toppingRepository = toppingRepository;
  }

  @GetMapping
  public List<ToppingResponse> list() {
    return toppingRepository.findByStatusOrderByNameAsc("ACTIVE")
        .stream().map(ToppingResponse::from).toList();
  }
}
