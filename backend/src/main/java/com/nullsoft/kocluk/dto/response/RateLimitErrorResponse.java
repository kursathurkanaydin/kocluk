package com.nullsoft.kocluk.dto.response;

import java.time.LocalDateTime;

public record RateLimitErrorResponse(
        LocalDateTime timestamp,
        String message,
        String path,
        int status,
        String error,
        long retryAfterSeconds
) {
}
