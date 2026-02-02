package com.nullsoft.kocluk.dto.request.comment;

import jakarta.validation.constraints.*;

public record CreateCommentRequest(
        @Size(min = 1, max = 400)
        @NotBlank(message = "Content is required")
        String content,

        @NotNull(message = "Rating is required")
        @Min(value = 1, message = "Rating must be at least 1")
        @Max(value = 5, message = "Rating must be at most 5")
        Integer rating,

        @NotBlank(message = "Coach email is required")
        String coachEmail
) {
}
