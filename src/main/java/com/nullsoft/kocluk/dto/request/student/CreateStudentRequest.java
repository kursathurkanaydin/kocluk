package com.nullsoft.kocluk.dto.request.student;

import com.nullsoft.kocluk.dto.request.target.CreateTargetRequest;

public record CreateStudentRequest(
        CreateTargetRequest target
) {
}
