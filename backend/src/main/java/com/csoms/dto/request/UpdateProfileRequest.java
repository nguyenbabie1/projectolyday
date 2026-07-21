package com.csoms.dto.request;

public record UpdateProfileRequest(
    String fullName,
    String email,
    String phone
) {}
