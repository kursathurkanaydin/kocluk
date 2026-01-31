package com.nullsoft.kocluk.dto.request.coach;

import jakarta.validation.constraints.*;

public record UpdateCoachRequest(
        @NotBlank(message = "First name cannot be blank")
        @Size(min = 2, max = 50, message = "First name must be between 2 and 50 characters")
        String firstName,

        @NotBlank(message = "Last name cannot be blank")
        @Size(min = 2, max = 50, message = "Last name must be between 2 and 50 characters")
        String lastName,

        @NotBlank(message = "Email cannot be blank")
        @Email(message = "Email format is invalid")
        String email,

        @NotBlank(message = "Phone number cannot be blank")
        @Pattern(
                regexp = "^\\+?[0-9]{10,15}$",
                message = "Phone number must be valid"
        )
        String phoneNumber,

        @NotBlank(message = "University cannot be blank")
        @Size(max = 100, message = "University cannot exceed 100 characters")
        String university,

        @NotBlank(message = "Department cannot be blank")
        @Size(max = 100, message = "Department cannot exceed 100 characters")
        String department,

        @NotNull(message = "Price cannot be null")
        @Positive(message = "Price must be greater than 0")
        Double price,

        @NotNull(message = "Rate cannot be null")
        @Min(value = 1, message = "Rate must be at least 1")
        @Max(value = 5, message = "Rate must be at most 5")
        Double rate,

        @NotBlank(message = "Biography cannot be blank")
        @Size(max = 1000, message = "Biography cannot exceed 1000 characters")
        String biography

) {
}
