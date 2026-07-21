package com.csoms.dto.request;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

public record CreateStaffRequest(
    @NotBlank(message = "Username không được trống")
    @Size(min = 3, max = 50, message = "Username từ 3-50 ký tự")
    String username,

    @NotBlank(message = "Họ tên không được trống")
    @Size(max = 100, message = "Họ tên tối đa 100 ký tự")
    String fullName,

    @NotBlank(message = "Mật khẩu không được trống")
    @Size(min = 6, message = "Mật khẩu ít nhất 6 ký tự")
    String password,

    @Email(message = "Email không hợp lệ")
    String email,

    @Pattern(regexp = "^$|^[0-9]{10,11}$", message = "SĐT không hợp lệ")
    String phone,

    @NotBlank(message = "Vai trò không được trống")
    String roleName,

    String status
) {
}
