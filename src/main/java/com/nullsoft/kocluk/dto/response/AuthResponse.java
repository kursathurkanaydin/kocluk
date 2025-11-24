package com.nullsoft.kocluk.dto.response;

import java.time.LocalDateTime;

public record AuthResponse (
        String token,
        String userId,
        LocalDateTime expiresAt
) {
}
