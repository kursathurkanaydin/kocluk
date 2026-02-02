package com.nullsoft.kocluk.dto.request.auth;

import com.nullsoft.kocluk.entity.Role;
import jakarta.validation.constraints.*;

public record CreateUserRequest(
        @NotBlank(message = "First name cannot be blank")
        @Size(min = 2, max = 50, message = "First name must be between 2 and 50 characters")
        String firstName,

        @NotBlank(message = "Last name cannot be blank")
        @Size(min = 2, max = 50, message = "Last name must be between 2 and 50 characters")
        String lastName,

        @NotBlank(message = "Email cannot be blank")
        @Email(message = "Email format is invalid")
        String email,

        @NotBlank(message = "Username cannot be blank")
        @Size(min = 3, max = 30, message = "Username must be between 3 and 30 characters")
        String username,

        @NotBlank(message = "Phone number cannot be blank")
        @Pattern(
                regexp = "^\\+?[0-9]{10,15}$",
                message = "Phone number must be valid"
        )
        String phoneNumber,

        @NotBlank(message = "Password cannot be blank")
        @Pattern(
                regexp = "^(?=.*[A-Z])(?=.*\\d)(?=.*[!@#$%^&*()_+\\-=\\[\\]{};':\"\\\\|,.<>/?]).{8,}$",
                message = "Password must be at least 8 characters long and contain at least one uppercase letter, one number, and one special character"
        )
        String password,

        @NotNull(message = "Role cannot be null")
        Role role
) {
}
