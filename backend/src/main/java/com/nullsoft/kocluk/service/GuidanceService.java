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
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@Transactional
public class GuidanceService {
    private static final Logger logger = LoggerFactory.getLogger(GuidanceService.class);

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

    public GuidanceResponse create(String currentStudent, CreateGuidanceRequest request){
        logger.debug("Creating guidance request from student: {} to coach: {}", currentStudent, request.coachEmail());

        Student student = findStudentByEmail(currentStudent);
        if (student.getCoach() != null) {
            logger.warn("Guidance creation failed: Student {} already has a coach", student.getUsername());
            throw new StudentAlreadyHasCoachException(
                    String.format(
                            ErrorMessages.STUDENT_ALREADY_HAS_COACH_WITH_USERNAME, student.getUsername()));
        }
        if (guidanceRepository.findActiveGuidanceByStudentEmail(student.getEmail()).size() >= 3 ) {
            logger.warn("Guidance creation failed: Student {} exceeded creation limit", student.getEmail());
            throw new StudentGuidanceCreationLimitExceededException(String.format(
                    ErrorMessages.STUDENT_EXCEED_CREATION_LIMIT_WITH_EMAIL, student.getEmail())
            );
        }
        Guidance newGuidance = guidanceMapper.toEntity(request);
        newGuidance.setStudent(studentRepository
                .findStudentByEmail(currentStudent)
                .orElseThrow(() -> new StudentNotFoundException(
                        ErrorMessages.STUDENT_NOT_FOUND_WITH_EMAIL)));
        newGuidance.setCoach(coachRepository.findCoachByEmail(request.coachEmail())
                .orElseThrow(() -> new CoachNotFoundException(
                        ErrorMessages.COACH_NOT_FOUND_WITH_EMAIL)));
        Guidance savedGuidance = guidanceRepository.save(newGuidance);
        logger.info("Guidance created successfully with id: {}, student: {}, coach: {}",
                savedGuidance.getId(), currentStudent, request.coachEmail());

        return guidanceMapper.toDto(savedGuidance);
    }

    public UserGuidanceResponse  getUserGuidance(String userEmail){
        logger.debug("Fetching guidances for user: {}", userEmail);

        findUserByEmail(userEmail);
        List<Guidance> guidances = guidanceRepository.findByStudentEmailOrCoachEmail(userEmail, userEmail);
        List<GuidanceResponse> guidanceResponses = guidances.stream().map(guidanceMapper::toDto).toList();
        logger.info("Retrieved {} guidances for user: {}", guidanceResponses.size(), userEmail);

        return new UserGuidanceResponse(userEmail, guidanceResponses);
    }

    public GuidanceResponse acceptGuidanceByCoach(String guidanceId, String currentUserEmail) {
        logger.debug("Coach {} attempting to accept guidance with id: {}", currentUserEmail, guidanceId);

        Coach coach = findCoachByEmail(currentUserEmail);
        Guidance dbGuidance = findGuidanceById(guidanceId);
        if (dbGuidance.getCoach() != coach) {
            logger.warn("Accept guidance failed: Coach {} is not authorized for guidance {}", coach.getUsername(), guidanceId);
            throw new NotAuthorizedException(
                    String.format(
                            ErrorMessages.COACH_CANNOT_CONFIRM_GUIDANCE_WITH_ID, coach.getUsername(), guidanceId));
        }
        if (!dbGuidance.isActive()) {
            logger.warn("Accept guidance failed: Guidance {} is not active", guidanceId);
            throw new GuidanceNotActiveException(
                    String.format(
                            ErrorMessages.GUIDANCE_NOT_ACTIVE_WITH_ID, guidanceId));
        }
        if (dbGuidance.getStudent().getCoach() != null) {
            logger.warn("Accept guidance failed: Student {} already has a coach", dbGuidance.getStudent().getUsername());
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
        logger.info("Guidance {} accepted successfully by coach {}, student {} assigned to coach",
                guidanceId, coach.getEmail(), student.getEmail());

        return guidanceMapper.toDto(updatedGuidance);
    }

    public GuidanceResponse rejectGuidance(String guidanceId, String currentUserEmail) {
        logger.debug("Coach {} attempting to reject guidance with id: {}", currentUserEmail, guidanceId);

        Coach coach = findCoachByEmail(currentUserEmail);
        Guidance dbGuidance = findGuidanceById(guidanceId);
        if (dbGuidance.getCoach() != coach) {
            logger.warn("Reject guidance failed: Coach {} is not authorized for guidance {}", coach.getUsername(), guidanceId);
            throw new NotAuthorizedException(
                    String.format(
                            ErrorMessages.COACH_CANNOT_CONFIRM_GUIDANCE_WITH_ID, coach.getUsername(), guidanceId));
        }
        if (!dbGuidance.isActive()) {
            logger.warn("Reject guidance failed: Guidance {} is not active", guidanceId);
            throw new GuidanceNotActiveException(
                    String.format(
                            ErrorMessages.GUIDANCE_NOT_ACTIVE_WITH_ID, guidanceId));
        }
        dbGuidance.setStatus(GuidanceStatus.REJECTED);
        dbGuidance.setActive(false);
        Guidance updatedGuidance = guidanceRepository.save(dbGuidance);
        logger.info("Guidance {} rejected successfully by coach {}", guidanceId, coach.getEmail());

        return guidanceMapper.toDto(updatedGuidance);
    }

    public GuidanceResponse cancelGuidance(String guidanceId, String currentUserEmail) {
        logger.debug("Student {} attempting to cancel guidance with id: {}", currentUserEmail, guidanceId);

        Student student = findStudentByEmail(currentUserEmail);
        Guidance dbGuidance = findGuidanceById(guidanceId);
        if (dbGuidance.getStudent() != student) {
            logger.warn("Cancel guidance failed: Student {} is not authorized for guidance {}", student.getUsername(), guidanceId);
            throw new NotAuthorizedException(
                    String.format(
                            "User with username %s cannot cancel guidance with id %s", student.getUsername(), guidanceId));
        }
        if (!dbGuidance.isActive()) {
            logger.warn("Cancel guidance failed: Guidance {} is not active", guidanceId);
            throw new GuidanceNotActiveException(
                    String.format(
                            ErrorMessages.GUIDANCE_NOT_ACTIVE_WITH_ID, guidanceId));
        }
        dbGuidance.setStatus(GuidanceStatus.CANCELLED);
        dbGuidance.setActive(false);
        Guidance updatedGuidance = guidanceRepository.save(dbGuidance);
        logger.info("Guidance {} cancelled successfully by student {}", guidanceId, student.getEmail());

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
