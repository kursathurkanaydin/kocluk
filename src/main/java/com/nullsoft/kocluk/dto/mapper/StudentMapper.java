package com.nullsoft.kocluk.dto.mapper;

import com.nullsoft.kocluk.dto.request.student.UpdateStudentRequest;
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
        student.setFirstName(request.firstName());
        student.setLastName(request.lastName());
        student.setEmail(request.email());
        student.setPhoneNumber(request.phoneNumber());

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
}