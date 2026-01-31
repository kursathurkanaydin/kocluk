package com.nullsoft.kocluk.dto.request.guidance;

public record CreateGuidanceRequest(
        String coachEmail,
        double price
) {
}
