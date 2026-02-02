package com.nullsoft.kocluk.dto.mapper;

import com.nullsoft.kocluk.dto.request.student.UpdateStudentRequest;
import com.nullsoft.kocluk.dto.response.CoachStudentResponse;
import com.nullsoft.kocluk.dto.response.StudentCoachResponse;
import com.nullsoft.kocluk.dto.response.StudentResponse;
import com.nullsoft.kocluk.entity.Student;
import com.nullsoft.kocluk.entity.Target;
import org.springframework.stereotype.Component;

@Component
public class StudentMapper {

    private final TargetMapper targetMapper;
    public StudentMapper(TargetMapper targetMapper) {
        this.targetMapper = targetMapper;
    }

    public void updateStudentFromRequest(UpdateStudentRequest request, Student student) {
        if (!request.firstName().isEmpty()) {
            student.setFirstName(request.firstName());
        }
        if (!request.lastName().isEmpty()) {
            student.setLastName(request.lastName());
        }
        if (!request.email().isEmpty()) {
            student.setEmail(request.email());
        }
        if (!request.phoneNumber().isEmpty()) {
            student.setPhoneNumber(request.phoneNumber());
        }
    }

    public StudentResponse toStudentResponseFromStudent(Student student) {
        StudentResponse response = new StudentResponse(
                student.getId(),
                student.getFirstName(),
                student.getLastName(),
                student.getEmail(),
                student.getPhoneNumber(),
                student.getTarget() != null ? targetMapper.toDto(student.getTarget()) : null,
                student.getDescription(),
                student.getCreatedDate(),
                student.getCoach() != null ?
                        new StudentCoachResponse(student.getCoach().getFullName(),
                                student.getCoach().getEmail())
                        : null
        );
        return response;
    }

    public CoachStudentResponse toCoachStudentResponse(Student student) {
        return new CoachStudentResponse(
                student.getFullName(),
                student.getEmail(),
                null
        );
    }
}