package com.csoms.config;

import com.csoms.entity.Role;
import com.csoms.entity.User;
import com.csoms.repository.RoleRepository;
import com.csoms.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

@Configuration
public class DataSeeder {

  @Bean
  public CommandLineRunner seedUsers(UserRepository userRepository,
                                      RoleRepository roleRepository,
                                      PasswordEncoder passwordEncoder) {
    return args -> {
      seed(userRepository, roleRepository, passwordEncoder, "admin", "admin123", "ADMIN", "System Admin", "admin@csoms.local", "0900000001");
      seed(userRepository, roleRepository, passwordEncoder, "staff", "staff123", "STAFF", "Counter Staff", "staff@csoms.local", "0900000002");
      seed(userRepository, roleRepository, passwordEncoder, "customer", "customer123", "CUSTOMER", "Nguyen Van A", "customer@csoms.local", "0900000003");
    };
  }

  private void seed(UserRepository userRepository, RoleRepository roleRepository,
                    PasswordEncoder encoder, String username, String password,
                    String roleName, String fullName, String email, String phone) {
    Role role = roleRepository.findByRoleNameIgnoreCase(roleName).orElseThrow();
    String newHash = encoder.encode(password);

    userRepository.findByUsername(username).ifPresentOrElse(
        existing -> {
          existing.setPasswordHash(newHash);
          existing.setRole(role);
          existing.setStatus("ACTIVE");
          userRepository.save(existing);
          System.out.println("[SEED] Updated password for existing user: " + username);
        },
        () -> {
          User user = User.builder()
              .role(role)
              .username(username)
              .passwordHash(newHash)
              .fullName(fullName)
              .email(email)
              .phone(phone)
              .status("ACTIVE")
              .build();
          userRepository.save(user);
          System.out.println("[SEED] Created user: " + username + " / " + password);
        }
    );
  }
}