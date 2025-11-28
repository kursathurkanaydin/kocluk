package com.nullsoft.kocluk.service;


import com.nullsoft.kocluk.dto.mapper.GuidanceMapper;
import com.nullsoft.kocluk.dto.request.guidance.CreateGuidanceRequest;
import com.nullsoft.kocluk.dto.response.GuidanceResponse;
import com.nullsoft.kocluk.dto.response.UserGuidanceResponse;
import com.nullsoft.kocluk.entity.*;
import com.nullsoft.kocluk.exception.*;
import com.nullsoft.kocluk.repository.CoachRepository;
import com.nullsoft.kocluk.repository.GuidanceRepository;
import com.nullsoft.kocluk.repository.StudentRepository;
import com.nullsoft.kocluk.repository.UserRepository;
import jakarta.transaction.Transactional;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@Transactional
public class GuidanceService {
    private final GuidanceRepository guidanceRepository;
    private final GuidanceMapper guidanceMapper;
    private final StudentRepository studentRepository;
    private final CoachRepository coachRepository;
    private final UserRepository userRepository;
    public GuidanceService(GuidanceRepository guidanceRepository, GuidanceMapper guidanceMapper,
                           StudentRepository studentRepository, CoachRepository coachRepository, UserRepository userRepository, UserRepository userRepository1) {
        this.guidanceRepository = guidanceRepository;
        this.guidanceMapper = guidanceMapper;
        this.studentRepository = studentRepository;
        this.coachRepository = coachRepository;
        this.userRepository = userRepository1;
    }

    public GuidanceResponse create(CreateGuidanceRequest request){
        Student student = findStudentByEmail(request.studentEmail());
        if (student.getCoach() != null) {
            throw new StudentAlreadyHasCoachException(
                    String.format(
                            ErrorMessages.STUDENT_ALREADY_HAS_COACH_WITH_USERNAME, student.getUsername()));
        }
        if (guidanceRepository.findActiveGuidanceByStudentEmail(student.getEmail()).size() >= 3 ) {
            throw new StudentGuidanceCreationLimitExceededException(String.format(
                    ErrorMessages.STUDENT_EXCEED_CREATION_LIMIT_WITH_EMAIL, student.getEmail())
            );
        }
        Guidance newGuidance = guidanceMapper.toEntity(request);
        newGuidance.setStudent(studentRepository
                .findStudentByEmail(request.studentEmail())
                .orElseThrow(() -> new StudentNotFoundException(
                        ErrorMessages.STUDENT_NOT_FOUND_WITH_EMAIL)));
        newGuidance.setCoach(coachRepository.findCoachByEmail(request.coachEmail())
                .orElseThrow(() -> new CoachNotFoundException(
                        ErrorMessages.COACH_NOT_FOUND_WITH_EMAIL)));
        Guidance savedGuidance = guidanceRepository.save(newGuidance);
        return guidanceMapper.toDto(savedGuidance);
    }

    public UserGuidanceResponse  getUserGuidance(String userEmail){
        findUserByEmail(userEmail);
        List<Guidance> guidances = guidanceRepository.findByStudentEmailOrCoachEmail(userEmail, userEmail);
        List<GuidanceResponse> guidanceResponses = guidances.stream().map(guidanceMapper::toDto).toList();
        return new UserGuidanceResponse(userEmail, guidanceResponses);
    }

    public GuidanceResponse acceptGuidanceByCoach(String guidanceId, String currentUserEmail) {
        Coach coach = findCoachByEmail(currentUserEmail);
        Guidance dbGuidance = findGuidanceById(guidanceId);
        if (dbGuidance.getCoach() != coach) {
            throw new NotAuthorizedException(
                    String.format(
                            ErrorMessages.COACH_CANNOT_CONFIRM_GUIDANCE_WITH_ID, coach.getUsername(), guidanceId));
        }
        if (!dbGuidance.isActive()) {
            throw new GuidanceNotActiveException(
                    String.format(
                            ErrorMessages.GUIDANCE_NOT_ACTIVE_WITH_ID, guidanceId));
        }
        if (dbGuidance.getStudent().getCoach() != null) {
            throw new StudentAlreadyHasCoachException(
                    String.format(
                            ErrorMessages.STUDENT_ALREADY_HAS_COACH_WITH_USERNAME, dbGuidance.getStudent().getUsername()));
        }

        dbGuidance.setStatus(GuidanceStatus.ACCEPTED);
        dbGuidance.setActive(false);

        Student student = dbGuidance.getStudent();
        student.setCoach(dbGuidance.getCoach());

        if (!coach.getStudents().contains(student)) {
            coach.getStudents().add(student);
        }
        coachRepository.save(coach);
        studentRepository.save(student);
        Guidance updatedGuidance = guidanceRepository.save(dbGuidance);
        return guidanceMapper.toDto(updatedGuidance);
    }

    public GuidanceResponse rejectGuidance(String guidanceId, String currentUserEmail) {
        Coach coach = findCoachByEmail(currentUserEmail);
        Guidance dbGuidance = findGuidanceById(guidanceId);
        if (dbGuidance.getCoach() != coach) {
            throw new NotAuthorizedException(
                    String.format(
                            ErrorMessages.COACH_CANNOT_CONFIRM_GUIDANCE_WITH_ID, coach.getUsername(), guidanceId));
        }
        if (!dbGuidance.isActive()) {
            throw new GuidanceNotActiveException(
                    String.format(
                            ErrorMessages.GUIDANCE_NOT_ACTIVE_WITH_ID, guidanceId));
        }
        dbGuidance.setStatus(GuidanceStatus.REJECTED);
        dbGuidance.setActive(false);
        Guidance updatedGuidance = guidanceRepository.save(dbGuidance);
        return guidanceMapper.toDto(updatedGuidance);
    }

    public GuidanceResponse cancelGuidance(String guidanceId, String currentUserEmail) {
        Student student = findStudentByEmail(currentUserEmail);
        Guidance dbGuidance = findGuidanceById(guidanceId);
        if (dbGuidance.getStudent() != student) {
            throw new NotAuthorizedException(
                    String.format(
                            "User with username %s cannot cancel guidance with id %s", student.getUsername(), guidanceId));
        }
        if (!dbGuidance.isActive()) {
            throw new GuidanceNotActiveException(
                    String.format(
                            ErrorMessages.GUIDANCE_NOT_ACTIVE_WITH_ID, guidanceId));
        }
        dbGuidance.setStatus(GuidanceStatus.CANCELLED);
        dbGuidance.setActive(false);
        Guidance updatedGuidance = guidanceRepository.save(dbGuidance);
        return guidanceMapper.toDto(updatedGuidance);
    }


    public Guidance findGuidanceById(String id) {
        return guidanceRepository.findById(id)
                .orElseThrow(() ->
                        new GuidanceNotFoundException(
                                String.format(ErrorMessages.GUIDANCE_NOT_FOUND_WITH_ID, id)));
    }

    public BaseUser findUserByEmail(String email) {
        return userRepository.findBaseUserByEmail(email)
                .orElseThrow(() -> new UserNotFoundException(
                        String.format(ErrorMessages.USER_NOT_FOUND_WITH_EMAIL, email)
                ) );
    }

    public Coach findCoachByEmail(String email) {
        return coachRepository.findCoachByEmail(email)
                .orElseThrow(() -> new CoachNotFoundException(
                        String.format(ErrorMessages.COACH_NOT_FOUND_WITH_EMAIL, email)
                ) );
    }

    public Student findStudentByEmail(String email) {
        return studentRepository.findStudentByEmail(email)
                .orElseThrow(() -> new StudentNotFoundException(
                        String.format(ErrorMessages.STUDENT_NOT_FOUND_WITH_EMAIL, email)
                ) );
    }

}
