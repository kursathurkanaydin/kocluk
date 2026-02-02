package com.nullsoft.kocluk.dto.response;

import java.time.LocalDateTime;

public record StudentResponse (
        String id,
        String firstName,
        String lastName,
        String email,
        String phoneNumber,
        TargetResponse targetResponse,
        String description,
        LocalDateTime createdAt,
        StudentCoachResponse studentCoachResponse

) {
}
