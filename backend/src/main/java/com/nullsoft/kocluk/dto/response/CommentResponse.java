package com.nullsoft.kocluk.dto.response;

import java.time.LocalDateTime;

public record CommentResponse(
        String id,
        String content,
        Integer rating,
        String studentMail,
        String coachMail,
        LocalDateTime createdAt
) {
}
