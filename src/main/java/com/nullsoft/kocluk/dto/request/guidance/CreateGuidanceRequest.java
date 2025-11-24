package com.nullsoft.kocluk.dto.request.guidance;

public record CreateGuidanceRequest(
        String studentEmail,
        String coachEmail,
        double price
) {
}
