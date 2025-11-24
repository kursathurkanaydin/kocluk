package com.nullsoft.kocluk.dto.request.target;

import com.nullsoft.kocluk.entity.Student;

public record UpdateTargetRequest(
        String id,
        String university,
        String department,
        int rank
) {
}
