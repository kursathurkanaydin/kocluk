package com.nullsoft.kocluk.dto.request.auth;

public record LoginRequest(
        String email,
        String password
) {
}
