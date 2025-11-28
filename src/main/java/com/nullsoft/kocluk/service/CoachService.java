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
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

import static com.nullsoft.kocluk.exception.ErrorMessages.USER_ALREADY_EXISTS_WITH_EMAIL;
import static com.nullsoft.kocluk.exception.ErrorMessages.USER_ALREADY_EXISTS_WITH_PHONE_NUMBER;

@Service
public class CoachService {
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
        if (!request.email().isEmpty() && userRepository.existsByEmail(request.email())) {
            throw new UserAlreadyExistsException(String.format(USER_ALREADY_EXISTS_WITH_EMAIL, request.email()));
        }
        if (!request.phoneNumber().isEmpty() && userRepository.existsByPhoneNumber(request.phoneNumber())) {
            throw new UserAlreadyExistsException(String.format(USER_ALREADY_EXISTS_WITH_PHONE_NUMBER, request.phoneNumber()));
        }

        Coach coachDb =  findCoachByEmail(email);
        coachMapper.updateCoachFromRequest(request, coachDb);
        Coach coach = coachRepository.save(coachDb);
        return coachMapper.toCoachResponseFromCoach(coach);


    }

    public Coach findCoachByEmail(String email){
        return coachRepository.findCoachByEmail(email).
                orElseThrow(() -> new CoachNotFoundException(String.format
                        (ErrorMessages.COACH_NOT_FOUND_WITH_EMAIL, email)));
    }

    public CoachResponse getByEmail(String email){
        Coach coach = coachRepository.findCoachByEmail(email).
                orElseThrow(() -> new CoachNotFoundException(String.format
                        (ErrorMessages.COACH_NOT_FOUND_WITH_EMAIL, email)));
        return coachMapper.toCoachResponseFromCoach(coach);
    }

    public List<CoachResponse> getAll() {
        return coachRepository.findAll().stream()
                .map(coachMapper::toCoachResponseFromCoach)
                .collect(Collectors.toList());
    }

    public List<CoachResponse> getByDepartment(String department) {
        return coachRepository.findByDepartment(department).stream()
                .map(coachMapper::toCoachResponseFromCoach)
                .collect(Collectors.toList());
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

}
