package com.nullsoft.kocluk.dto.request.target;

import com.nullsoft.kocluk.entity.Student;

public record CreateTargetRequest(
        String university,
        String department,
        int rank,
        String studentEmail
) {
}
