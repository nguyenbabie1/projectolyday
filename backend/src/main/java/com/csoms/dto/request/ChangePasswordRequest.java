package com.csoms.dto.request;

public record ChangePasswordRequest(
    String oldPassword,
    String newPassword
) {}
