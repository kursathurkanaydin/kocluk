package com.nullsoft.kocluk.dto.request.student;

import com.nullsoft.kocluk.dto.request.target.CreateTargetRequest;
import com.nullsoft.kocluk.entity.Role;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

public record UpdateStudentRequest(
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
        String phoneNumber
) {
}
