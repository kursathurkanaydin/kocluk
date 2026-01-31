package com.nullsoft.kocluk.dto.request.guidance;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;

public record CreateGuidanceRequest(
        @NotBlank(message = "Email cannot be blank")
        @Email(message = "Email format is invalid")
        String studentEmail,

        @NotBlank(message = "Email cannot be blank")
        @Email(message = "Email format is invalid")
        String coachEmail,

        @NotNull(message = "Price cannot be null")
        @Positive(message = "Price must be greater than 0")
        Double price
) {
}
