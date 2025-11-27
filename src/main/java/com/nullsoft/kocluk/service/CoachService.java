package com.nullsoft.kocluk.service;

import com.nullsoft.kocluk.repository.CoachRepository;
import org.springframework.stereotype.Service;

@Service
public class CoachService {
    private final CoachRepository coachRepository;

    public CoachService(CoachRepository coachRepository) {
        this.coachRepository = coachRepository;
    }



    public boolean existsByEmail(String email) {
        return coachRepository.existsByEmail(email);
    }

    public boolean existsById(String id) {
        return coachRepository.existsById(id);
    }
}
