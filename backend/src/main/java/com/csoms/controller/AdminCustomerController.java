package com.csoms.controller;

import com.csoms.dto.response.UserResponse;
import com.csoms.entity.User;
import com.csoms.exception.BadRequestException;
import com.csoms.repository.UserRepository;
import java.util.List;
import org.springframework.data.domain.Sort;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/admin/customers")
public class AdminCustomerController {

  private final UserRepository userRepository;

  public AdminCustomerController(UserRepository userRepository) {
    this.userRepository = userRepository;
  }

  @GetMapping
  public List<UserResponse> list() {
    return userRepository.findAll(Sort.by(Sort.Direction.DESC, "createdAt"))
        .stream()
        .filter(u -> u.getRole() != null && "CUSTOMER".equalsIgnoreCase(u.getRole().getRoleName()))
        .map(UserResponse::from)
        .toList();
  }

  @PutMapping("/{id}/status")
  public ResponseEntity<Void> toggleStatus(@PathVariable Long id) {
    User user = userRepository.findById(id).orElseThrow(() -> new BadRequestException("Không tìm thấy"));
    user.setStatus(user.getStatus().equalsIgnoreCase("ACTIVE") ? "INACTIVE" : "ACTIVE");
    userRepository.save(user);
    return ResponseEntity.ok().build();
  }
}
