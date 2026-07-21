package com.csoms.dto.request;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

public record UpdateStaffRequest(
    @Size(min = 3, max = 50, message = "Username từ 3-50 ký tự")
    String username,

    String fullName,

    String email,

    @Pattern(regexp = "^$|^[0-9]{10,11}$", message = "SĐT không hợp lệ")
    String phone,

    String roleName,

    String status
) {
}