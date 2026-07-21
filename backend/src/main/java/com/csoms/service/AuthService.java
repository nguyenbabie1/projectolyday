package com.csoms.service;

import com.csoms.dto.request.AuthRequest;
import com.csoms.dto.response.AuthResponse;
import com.csoms.entity.Role;
import com.csoms.entity.User;
import com.csoms.exception.ConflictException;
import com.csoms.repository.RoleRepository;
import com.csoms.repository.UserRepository;
import com.csoms.mapper.AuthMapper;
import com.csoms.security.JwtService;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthService {

  private final AuthenticationManager authManager;
  private final UserRepository userRepository;
  private final RoleRepository roleRepository;
  private final PasswordEncoder passwordEncoder;
  private final JwtService jwtService;
  private final AuthMapper authMapper;

  public AuthService(AuthenticationManager authManager, UserRepository userRepository, RoleRepository roleRepository, PasswordEncoder passwordEncoder, JwtService jwtService, AuthMapper authMapper) {
    this.authManager = authManager;
    this.userRepository = userRepository;
    this.roleRepository = roleRepository;
    this.passwordEncoder = passwordEncoder;
    this.jwtService = jwtService;
    this.authMapper = authMapper;
  }

  public AuthResponse register(AuthRequest request) {
    if (userRepository.existsByUsername(request.username())) {
      throw new ConflictException("Tên đăng nhập đã tồn tại.");
    }
    Role role = roleRepository.findByRoleNameIgnoreCase("CUSTOMER").orElseThrow(() -> new RuntimeException("Role not found"));
    User user = User.builder()
        .role(role)
        .username(request.username())
        .passwordHash(passwordEncoder.encode(request.password()))
        .fullName(request.username())
        .status("ACTIVE")
        .build();
    userRepository.save(user);
    String token = jwtService.generateToken(user.getUsername(), user.getRole().getRoleName());
    return authMapper.toResponse(token, user);
  }

  public AuthResponse login(AuthRequest request) {
    authManager.authenticate(new UsernamePasswordAuthenticationToken(request.username(), request.password()));
    User user = userRepository.findByUsername(request.username()).orElseThrow();
    String token = jwtService.generateToken(user.getUsername(), user.getRole().getRoleName());
    return authMapper.toResponse(token, user);
  }
}
