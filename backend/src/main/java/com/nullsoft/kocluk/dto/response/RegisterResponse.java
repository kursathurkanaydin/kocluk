package com.nullsoft.kocluk.dto.response;

import com.nullsoft.kocluk.entity.Role;

import java.time.LocalDateTime;

public record RegisterResponse (
        String userId,
        String email,
        String fullName,
        String phoneNumber,
        String role,
        String username,
        LocalDateTime createdAt
) {
}
