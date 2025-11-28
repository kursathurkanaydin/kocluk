package com.nullsoft.kocluk.dto.request.target;

public record CreateTargetRequest(
        String university,
        String department,
        int rank
) {
}
