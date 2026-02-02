package com.nullsoft.kocluk.dto.request.task;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record UpdateTaskRequest(
        @NotBlank(message = "Description is required")
        @Size(max = 300, message = "Description cannot exceed 300 characters")
        String description
) {
}
