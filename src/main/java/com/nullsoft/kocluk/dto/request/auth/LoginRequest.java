package com.nullsoft.kocluk.dto.request.auth;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;

public record LoginRequest(
        @NotBlank(message = "Email cannot be blank")
        @Email(message = "Email format is invalid")
        String email,


        @NotBlank(message = "Password cannot be blank")
        @Pattern(
                regexp = "^(?=.*[A-Z])(?=.*\\d)(?=.*[!@#$%^&*()_+\\-=\\[\\]{};':\"\\\\|,.<>/?]).{8,}$",
                message = "Password must be at least 8 characters long and contain at least one uppercase letter, one number, and one special character"
        )
        String password
) {
}
