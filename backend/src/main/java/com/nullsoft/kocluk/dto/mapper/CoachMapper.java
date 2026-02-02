package com.nullsoft.kocluk.dto.mapper;

import com.nullsoft.kocluk.dto.request.coach.UpdateCoachRequest;
import com.nullsoft.kocluk.dto.response.CoachResponse;
import com.nullsoft.kocluk.entity.Coach;
import org.springframework.stereotype.Component;

@Component
public class CoachMapper {
    private final StudentMapper studentMapper;

    public CoachMapper(StudentMapper studentMapper) {
        this.studentMapper = studentMapper;
    }


    public void updateCoachFromRequest(UpdateCoachRequest request, Coach coach) {
        if (request.firstName() != null) {
            coach.setFirstName(request.firstName());
        }

        if (request.lastName() != null) {
            coach.setLastName(request.lastName());
        }

        if (request.email() != null) {
            coach.setEmail(request.email());
        }

        if (request.phoneNumber() != null) {
            coach.setPhoneNumber(request.phoneNumber());
        }

        if (request.university() != null) {
            coach.setUniversity(request.university());
        }

        if (request.department() != null) {
            coach.setDepartment(request.department());
        }

        if (request.price() != 0) {
            coach.setPrice(request.price());
        }

        if (request.biography() != null) {
            coach.setBiography(request.biography());
        }

        if (request.isAvailable() != null) {
            coach.setAvailable(request.isAvailable());
        }

    }

    public CoachResponse toCoachResponseFromCoach(Coach coach) {
        CoachResponse response = new CoachResponse(
                coach.getId(),
                coach.getFirstName(),
                coach.getLastName(),
                coach.getRate(),
                coach.getPrice(),
                coach.isAvailable(),
                coach.getEmail(),
                coach.getPhoneNumber(),
                coach.getUniversity(),
                coach.getDepartment(),
                coach.getBiography(),
                coach.getStudents().stream().map(studentMapper::toCoachStudentResponse).toList()
        );

        return response;
    }


}
