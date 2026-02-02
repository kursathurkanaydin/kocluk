package com.nullsoft.kocluk.dto.response;

import java.time.LocalDate;

public record TaskResponse(
        String id,
        String description,
        String status,
        String todoListId,
        LocalDate createdAt,
        LocalDate updatedAt
) {
}
