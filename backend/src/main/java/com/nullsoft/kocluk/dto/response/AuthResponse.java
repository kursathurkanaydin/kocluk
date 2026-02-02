package com.nullsoft.kocluk.dto.response;

import java.util.Date;

public record AuthResponse (
        String token,
        String userId,
        Date expiresAt,
        String role
) {
}
