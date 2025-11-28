package com.nullsoft.kocluk.dto.request.target;

public record UpdateTargetRequest(
        String id,
        String university,
        String department,
        int rank
) {
}
