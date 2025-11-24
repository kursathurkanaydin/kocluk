package com.nullsoft.kocluk.service;


import com.nullsoft.kocluk.dto.mapper.GuidanceMapper;
import com.nullsoft.kocluk.dto.request.guidance.CreateGuidanceRequest;
import com.nullsoft.kocluk.dto.response.GuidanceResponse;
import com.nullsoft.kocluk.dto.response.UserGuidanceResponse;
import com.nullsoft.kocluk.entity.Guidance;
import com.nullsoft.kocluk.exception.CoachNotFoundException;
import com.nullsoft.kocluk.exception.ErrorMessages;
import com.nullsoft.kocluk.exception.StudentNotFoundException;
import com.nullsoft.kocluk.repository.CoachRepository;
import com.nullsoft.kocluk.repository.GuidanceRepository;
import com.nullsoft.kocluk.repository.StudentRepository;
import com.nullsoft.kocluk.repository.UserRepository;
import org.springframework.boot.jpa.autoconfigure.EntityManagerFactoryBuilderCustomizer;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class GuidanceService {
    private final GuidanceRepository guidanceRepository;
    private final GuidanceMapper guidanceMapper;
    private final StudentRepository studentRepository;
    private final CoachRepository coachRepository;
    private final UserRepository userRepository;


    public GuidanceService(GuidanceRepository guidanceRepository, GuidanceMapper guidanceMapper,
                           StudentRepository studentRepository, CoachRepository coachRepository, UserRepository userRepository) {
        this.guidanceRepository = guidanceRepository;
        this.guidanceMapper = guidanceMapper;
        this.studentRepository = studentRepository;
        this.coachRepository = coachRepository;
        this.userRepository = userRepository;
    }

    public GuidanceResponse create(CreateGuidanceRequest request){
        Guidance newGuidance = guidanceMapper.toEntity(request);
        newGuidance.setStudent(studentRepository
                .findStudentByEmail(request.studentEmail())
                .orElseThrow(() -> new StudentNotFoundException(ErrorMessages.STUDENT_NOT_FOUND_WITH_EMAIL)));
        newGuidance.setCoach(coachRepository.findCoachByEmail(request.coachEmail())
                .orElseThrow(() -> new CoachNotFoundException(ErrorMessages.COACH_NOT_FOUND_WITH_EMAIL)));
        Guidance savedGuidance = guidanceRepository.save(newGuidance);
        return guidanceMapper.toDto(savedGuidance);
    }

    public UserGuidanceResponse  getUserGuidance(String userEmail){
        List<Guidance> guidances = guidanceRepository.findByStudentEmailOrCoachEmail(userEmail, userEmail);
        List<GuidanceResponse> guidanceResponses = guidances.stream().map(guidanceMapper::toDto).toList();
        return new UserGuidanceResponse(userEmail, guidanceResponses);
    }



}
