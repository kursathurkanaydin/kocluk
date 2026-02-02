package com.nullsoft.kocluk.dto.mapper;

import com.nullsoft.kocluk.dto.request.guidance.CreateGuidanceRequest;
import com.nullsoft.kocluk.dto.response.GuidanceResponse;
import com.nullsoft.kocluk.entity.Guidance;
import com.nullsoft.kocluk.entity.GuidanceStatus;
import org.springframework.stereotype.Component;

@Component
public class GuidanceMapper {

    public Guidance toEntity(CreateGuidanceRequest request) {
        Guidance guidance = new Guidance();
        guidance.setPrice(request.price());
        guidance.setStatus(GuidanceStatus.PENDING);
        guidance.setActive(true);
        return guidance;
    }

    public GuidanceResponse toDto(Guidance guidance) {
        return new GuidanceResponse(
                guidance.getId(),
                guidance.getStudent().getEmail(),
                guidance.getCoach().getEmail(),
                guidance.getPrice(),
                guidance.getStartDate(),
                guidance.getStatus().name()
        );
    }
}
