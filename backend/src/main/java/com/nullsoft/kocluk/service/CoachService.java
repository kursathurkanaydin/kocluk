package com.nullsoft.kocluk.service;

import com.nullsoft.kocluk.dto.mapper.CoachMapper;
import com.nullsoft.kocluk.dto.request.coach.UpdateCoachRequest;
import com.nullsoft.kocluk.dto.response.CoachResponse;
import com.nullsoft.kocluk.dto.response.StudentResponse;
import com.nullsoft.kocluk.entity.Coach;
import com.nullsoft.kocluk.entity.Student;
import com.nullsoft.kocluk.exception.CoachNotFoundException;
import com.nullsoft.kocluk.exception.ErrorMessages;
import com.nullsoft.kocluk.exception.StudentNotFoundException;
import com.nullsoft.kocluk.exception.UserAlreadyExistsException;
import com.nullsoft.kocluk.repository.CoachRepository;
import com.nullsoft.kocluk.repository.UserRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

import static com.nullsoft.kocluk.exception.ErrorMessages.USER_ALREADY_EXISTS_WITH_EMAIL;
import static com.nullsoft.kocluk.exception.ErrorMessages.USER_ALREADY_EXISTS_WITH_PHONE_NUMBER;

@Service
public class CoachService {
    private static final Logger logger = LoggerFactory.getLogger(CoachService.class);

    private final CoachRepository coachRepository;
    private final UserRepository userRepository;
    private final CoachMapper coachMapper;

    public CoachService(CoachRepository coachRepository, UserRepository userRepository, CoachMapper coachMapper) {
        this.coachRepository = coachRepository;
        this.userRepository = userRepository;
        this.coachMapper = coachMapper;
    }



    public boolean existsByEmail(String email) {
        return coachRepository.existsByEmail(email);
    }

    public boolean existsById(String id) {
        return coachRepository.existsById(id);
    }

    public CoachResponse update (String email, UpdateCoachRequest request) {
        logger.debug("Updating coach with email: {}", email);

        Coach coachDb =  findCoachByEmail(email);
        if (!request.email().isEmpty() && !request.email().equals(email) && userRepository.existsByEmail(request.email())) {
            logger.warn("Update failed: Email already exists: {}", request.email());
            throw new UserAlreadyExistsException(String.format(USER_ALREADY_EXISTS_WITH_EMAIL, request.email()));
        }
        if (!request.phoneNumber().isEmpty() && !request.phoneNumber().equals(coachDb.getPhoneNumber()) && userRepository.existsByPhoneNumber(request.phoneNumber())) {
            logger.warn("Update failed: Phone number already exists: {}", request.phoneNumber());
            throw new UserAlreadyExistsException(String.format(USER_ALREADY_EXISTS_WITH_PHONE_NUMBER, request.phoneNumber()));
        }


        coachMapper.updateCoachFromRequest(request, coachDb);
        Coach coach = coachRepository.save(coachDb);
        logger.info("Coach updated successfully with email: {}, id: {}", coach.getEmail(), coach.getId());

        return coachMapper.toCoachResponseFromCoach(coach);


    }

    public Coach findCoachByEmail(String email){
        return coachRepository.findCoachByEmail(email).
                orElseThrow(() -> new CoachNotFoundException(String.format
                        (ErrorMessages.COACH_NOT_FOUND_WITH_EMAIL, email)));
    }

    public CoachResponse getByEmail(String email){
        logger.debug("Fetching coach with email: {}", email);

        Coach coach = coachRepository.findCoachByEmail(email).
                orElseThrow(() -> {
                    logger.warn("Coach not found with email: {}", email);
                    return new CoachNotFoundException(String.format
                            (ErrorMessages.COACH_NOT_FOUND_WITH_EMAIL, email));
                });
        logger.debug("Coach found with email: {}", email);
        return coachMapper.toCoachResponseFromCoach(coach);
    }

    public List<CoachResponse> getAll() {
        logger.debug("Fetching all coaches");
        List<CoachResponse> coaches = coachRepository.findAll().stream()
                .map(coachMapper::toCoachResponseFromCoach)
                .collect(Collectors.toList());
        logger.info("Retrieved {} coaches", coaches.size());
        return coaches;
    }

    public List<CoachResponse> getByDepartment(String department) {
        logger.debug("Fetching coaches by department: {}", department);
        List<CoachResponse> coaches = coachRepository.findByDepartment(department).stream()
                .map(coachMapper::toCoachResponseFromCoach)
                .collect(Collectors.toList());
        logger.info("Retrieved {} coaches from department: {}", coaches.size(), department);
        return coaches;
    }

    public List<CoachResponse> getByUniversity(String university) {
        return coachRepository.findByUniversity(university).stream()
                .map(coachMapper::toCoachResponseFromCoach)
                .collect(Collectors.toList());
    }

    public List<CoachResponse> getByFirstName(String firstName) {
        return coachRepository.findByFirstName(firstName).stream()
                .map(coachMapper::toCoachResponseFromCoach)
                .collect(Collectors.toList());
    }

    public List<CoachResponse> getByLastName(String lastName) {
        return coachRepository.findByLastName(lastName).stream()
                .map(coachMapper::toCoachResponseFromCoach)
                .collect(Collectors.toList());
    }

    public List<CoachResponse> search(String department, String university, String firstName, String lastName) {

        List<Coach> coaches = coachRepository.searchCoaches(department, university, firstName, lastName);

        return coaches.stream()
                .map(coachMapper::toCoachResponseFromCoach)
                .collect(Collectors.toList());
    }

    public Long getCoachCount() {
        return coachRepository.count();
    }

    public List<CoachResponse> getRecentlyRegisteredCoaches(int limit) {
        logger.debug("Fetching recently registered coaches with limit: {}", limit);
        List<CoachResponse> coaches = coachRepository.findAllByOrderByCreatedDateDesc(limit).stream()
                .map(coachMapper::toCoachResponseFromCoach)
                .collect(Collectors.toList());
        logger.info("Retrieved {} recently registered coaches", coaches.size());
        return coaches;
    }

    public void deleteCoach(String coachId) {
        logger.debug("Deleting coach with id: {}", coachId);
        if (!coachRepository.existsById(coachId)) {
            logger.warn("Delete failed: Coach not found with id: {}", coachId);
            throw new CoachNotFoundException(String.format(ErrorMessages.COACH_NOT_FOUND_WITH_ID, coachId));
        }
        coachRepository.deleteById(coachId);
        logger.info("Coach deleted successfully with id: {}", coachId);
    }
}
