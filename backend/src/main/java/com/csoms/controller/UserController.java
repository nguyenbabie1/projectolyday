package com.csoms.controller;

import com.csoms.dto.request.ChangePasswordRequest;
import com.csoms.dto.request.UpdateProfileRequest;
import com.csoms.dto.response.UserResponse;
import com.csoms.entity.User;
import com.csoms.exception.BadRequestException;
import com.csoms.repository.UserRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/users")
public class UserController {

  private final UserRepository userRepository;
  private final PasswordEncoder passwordEncoder;

  public UserController(UserRepository userRepository, PasswordEncoder passwordEncoder) {
    this.userRepository = userRepository;
    this.passwordEncoder = passwordEncoder;
  }

  @GetMapping("/me")
  public ResponseEntity<UserResponse> me(Authentication auth) {
    User user = userRepository.findByUsername(auth.getName())
        .orElseThrow(() -> new BadRequestException("Không tìm thấy tài khoản"));
    return ResponseEntity.ok(UserResponse.from(user));
  }

  @PutMapping("/me")
  public ResponseEntity<UserResponse> updateProfile(Authentication auth, @RequestBody UpdateProfileRequest req) {
    User user = userRepository.findByUsername(auth.getName())
        .orElseThrow(() -> new BadRequestException("Không tìm thấy tài khoản"));
    if (req.fullName() != null && !req.fullName().isBlank()) user.setFullName(req.fullName());
    if (req.email() != null) user.setEmail(req.email().isBlank() ? null : req.email());
    if (req.phone() != null) user.setPhone(req.phone().isBlank() ? null : req.phone());
    return ResponseEntity.ok(UserResponse.from(userRepository.save(user)));
  }

  @PutMapping("/me/password")
  public ResponseEntity<Void> changePassword(Authentication auth, @RequestBody ChangePasswordRequest req) {
    User user = userRepository.findByUsername(auth.getName())
        .orElseThrow(() -> new BadRequestException("Không tìm thấy tài khoản"));
    if (req.oldPassword() == null || req.newPassword() == null) {
      throw new BadRequestException("Vui lòng nhập đầy đủ mật khẩu cũ và mới");
    }
    if (!passwordEncoder.matches(req.oldPassword(), user.getPasswordHash())) {
      throw new BadRequestException("Mật khẩu cũ không đúng");
    }
    if (req.newPassword().length() < 6) {
      throw new BadRequestException("Mật khẩu mới phải có ít nhất 6 ký tự");
    }
    user.setPasswordHash(passwordEncoder.encode(req.newPassword()));
    userRepository.save(user);
    return ResponseEntity.ok().build();
  }
}
