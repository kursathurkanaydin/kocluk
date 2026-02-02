package com.nullsoft.kocluk.dto.response;

import java.util.List;

public record UserGuidanceResponse(
        String userEmail,
        List<GuidanceResponse> guidances
) {
}
