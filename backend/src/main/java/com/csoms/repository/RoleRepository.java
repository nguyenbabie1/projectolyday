package com.csoms.repository;

import com.csoms.entity.Role;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface RoleRepository extends JpaRepository<Role, Long> {
  Optional<Role> findByRoleNameIgnoreCase(String roleName);
}
