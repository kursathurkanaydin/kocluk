package com.nullsoft.kocluk.dto.request.student;

import com.nullsoft.kocluk.dto.request.target.CreateTargetRequest;
import com.nullsoft.kocluk.entity.Role;

public record UpdateStudentRequest(
        String firstName,
        String lastName,
        String email,
        String phoneNumber
) {
}
