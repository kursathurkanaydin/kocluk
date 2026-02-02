package com.nullsoft.kocluk.dto.request.target;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import jakarta.validation.constraints.Size;

public record CreateTargetRequest(
        @NotBlank(message = "University cannot be blank")
        @Size(max = 100, message = "University cannot exceed 100 characters")
        String university,

        @NotBlank(message = "Department cannot be blank")
        @Size(max = 100, message = "Department cannot exceed 100 characters")
        String department,

        @NotNull(message = "Rank cannot be null")
        @Positive(message = "Rank must be greater than 0")
        Integer rank
) {
}
