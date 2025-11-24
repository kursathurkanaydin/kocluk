package com.nullsoft.kocluk.dto.request.auth;

import com.nullsoft.kocluk.entity.Role;

public record CreateUserRequest(
        String firstName,
        String lastName,
        String email,
        String username,
        String phoneNumber,
        String password,
        Role role
) {
}
