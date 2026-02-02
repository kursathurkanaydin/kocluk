package com.nullsoft.kocluk.dto.request.todolist;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;

public record CreateToDoListRequest(
        @NotBlank(message = "Email cannot be blank")
        @Email(message = "Email format is invalid")
        String studentEmail
) {
}
