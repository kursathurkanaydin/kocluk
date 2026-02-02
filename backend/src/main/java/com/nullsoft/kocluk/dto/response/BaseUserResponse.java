package com.nullsoft.kocluk.dto.response;

public record BaseUserResponse (
        String id,
        String firstName,
        String lastName,
        String email,
        String phoneNumber,
        String username,
        String role
) {
}
