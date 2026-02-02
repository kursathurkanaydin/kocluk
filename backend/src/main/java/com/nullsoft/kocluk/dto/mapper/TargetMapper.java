package com.nullsoft.kocluk.dto.mapper;

import com.nullsoft.kocluk.dto.request.target.CreateTargetRequest;
import com.nullsoft.kocluk.dto.request.target.UpdateTargetRequest;
import com.nullsoft.kocluk.dto.response.TargetResponse;
import com.nullsoft.kocluk.entity.Student;
import com.nullsoft.kocluk.entity.Target;
import org.springframework.stereotype.Component;

@Component
public class TargetMapper {
    public TargetResponse toDto(Target target) {
        return new TargetResponse(
                target.getId(),
                target.getUniversity(),
                target.getDepartment(),
                target.getRank()
        );

    }

    public Target toEntityFromUpdateRequest(UpdateTargetRequest updateTargetRequest, Target target) {
        target.setUniversity(updateTargetRequest.university());
        target.setDepartment(updateTargetRequest.department());
        target.setRank(updateTargetRequest.rank());
        return target;
    }

    public Target toEntity(CreateTargetRequest createTargetRequest) {
        return new Target(
                createTargetRequest.university(),
                createTargetRequest.department(),
                createTargetRequest.rank(),
                null


        );
    }

}
