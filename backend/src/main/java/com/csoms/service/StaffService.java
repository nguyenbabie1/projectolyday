package com.csoms.service;

import com.csoms.dto.request.CreateStaffRequest;
import com.csoms.dto.request.UpdateStaffRequest;
import com.csoms.dto.response.UserResponse;
import com.csoms.entity.Role;
import com.csoms.entity.User;
import com.csoms.exception.BadRequestException;
import com.csoms.exception.ConflictException;
import com.csoms.repository.RoleRepository;
import com.csoms.repository.UserRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class StaffService {

  private final UserRepository userRepository;
  private final RoleRepository roleRepository;
  private final PasswordEncoder passwordEncoder;

  public StaffService(UserRepository userRepository, RoleRepository roleRepository, PasswordEncoder passwordEncoder) {
    this.userRepository = userRepository;
    this.roleRepository = roleRepository;
    this.passwordEncoder = passwordEncoder;
  }

  public Page<UserResponse> list(String keyword, int page, int size) {
    PageRequest pageable = PageRequest.of(page, size, Sort.by("createdAt").descending());
    Page<User> users = keyword != null && !keyword.isBlank()
        ? userRepository.findByUsernameContainingIgnoreCaseOrFullNameContainingIgnoreCase(keyword, keyword, pageable)
        : userRepository.findAll(pageable);
    return users.map(UserResponse::from);
  }

  public UserResponse create(CreateStaffRequest req) {
    if (userRepository.existsByUsername(req.username())) {
      throw new ConflictException("Username đã tồn tại");
    }
    if (req.email() != null && !req.email().isBlank() && userRepository.existsByEmail(req.email())) {
      throw new ConflictException("Email đã được sử dụng");
    }
    Role role = roleRepository.findByRoleNameIgnoreCase(req.roleName())
        .orElseThrow(() -> new BadRequestException("Vai trò không hợp lệ"));

    User user = new User();
    user.setRole(role);
    user.setUsername(req.username());
    user.setPasswordHash(passwordEncoder.encode(req.password()));
    user.setFullName(req.fullName());
    user.setEmail(req.email() != null && !req.email().isBlank() ? req.email() : null);
    user.setPhone(req.phone() != null && !req.phone().isBlank() ? req.phone() : null);
    user.setStatus(req.status() != null ? req.status() : "ACTIVE");
    return UserResponse.from(userRepository.save(user));
  }

  public UserResponse update(Long id, UpdateStaffRequest req) {
    User user = userRepository.findById(id)
        .orElseThrow(() -> new BadRequestException("Không tìm thấy nhân viên"));
    if (req.fullName() != null) user.setFullName(req.fullName());
    if (req.email() != null) user.setEmail(req.email().isBlank() ? null : req.email());
    if (req.phone() != null) user.setPhone(req.phone().isBlank() ? null : req.phone());
    if (req.roleName() != null) {
      Role role = roleRepository.findByRoleNameIgnoreCase(req.roleName())
          .orElseThrow(() -> new BadRequestException("Vai trò không hợp lệ"));
      user.setRole(role);
    }
    if (req.status() != null) user.setStatus(req.status());
    return UserResponse.from(userRepository.save(user));
  }

  public User findById(Long id) {
    return userRepository.findById(id)
        .orElseThrow(() -> new BadRequestException("Không tìm thấy nhân viên"));
  }

  public void toggleStatus(Long id) {
    User user = userRepository.findById(id)
        .orElseThrow(() -> new BadRequestException("Không tìm thấy nhân viên"));
    user.setStatus(user.getStatus().equals("ACTIVE") ? "INACTIVE" : "ACTIVE");
    userRepository.save(user);
  }
}
