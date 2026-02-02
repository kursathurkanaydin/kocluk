package com.nullsoft.kocluk.dto.request.task;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record CreateTaskRequest(
        @NotBlank(message = "To-Do List ID is required")
        String toDoListId,

        @NotBlank(message = "Description is required")
        @Size(max = 300, message = "Description cannot exceed 300 characters")
        String description
) {
}
