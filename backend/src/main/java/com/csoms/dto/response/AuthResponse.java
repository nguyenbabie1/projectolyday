package com.csoms.dto.response;

public record AuthResponse(String token, UserResponse user) {
}
