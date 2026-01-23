package com.nullsoft.kocluk.service;

import com.nullsoft.kocluk.dto.mapper.TargetMapper;
import com.nullsoft.kocluk.dto.request.target.CreateTargetRequest;
import com.nullsoft.kocluk.dto.request.target.UpdateTargetRequest;
import com.nullsoft.kocluk.dto.response.TargetResponse;
import com.nullsoft.kocluk.entity.Student;
import com.nullsoft.kocluk.entity.Target;
import com.nullsoft.kocluk.exception.ErrorMessages;
import com.nullsoft.kocluk.exception.StudentNotFoundException;
import com.nullsoft.kocluk.exception.TargetNotFoundException;
import com.nullsoft.kocluk.repository.StudentRepository;
import com.nullsoft.kocluk.repository.TargetRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

@Service
public class TargetService {
    private static final Logger logger = LoggerFactory.getLogger(TargetService.class);

    private final TargetMapper targetMapper;
    private final TargetRepository targetRepository;
    private final StudentRepository studentRepository;


    public TargetService(TargetMapper targetMapper, TargetRepository targetRepository, StudentRepository studentRepository) {
        this.targetMapper = targetMapper;
        this.targetRepository = targetRepository;
        this.studentRepository = studentRepository;
    }

    public TargetResponse create(CreateTargetRequest createTargetRequest, String currentUserEmail){
        logger.debug("Creating target for student: {}", currentUserEmail);

        Target target = targetMapper.toEntity(createTargetRequest);
        Student dbStudent = findStudentByEmail(currentUserEmail);
        target.setStudent(dbStudent);
        Target savedTarget = targetRepository.save(target);
        logger.info("Target created successfully with id: {} for student: {}", savedTarget.getId(), currentUserEmail);

        return  targetMapper.toDto(savedTarget);
    }

    public TargetResponse update(UpdateTargetRequest updateTargetRequest){
        logger.debug("Updating target with id: {}", updateTargetRequest.id());

        Target dbTarget = targetRepository.findById(updateTargetRequest.id()).
                orElseThrow(() -> {
                    logger.warn("Target not found with id: {}", updateTargetRequest.id());
                    return new TargetNotFoundException(String.format
                            (ErrorMessages.TARGET_NOT_FOUND_WITH_ID, updateTargetRequest.id()));
                });
        targetMapper.toEntityFromUpdateRequest(updateTargetRequest, dbTarget);
        Target savedTarget = targetRepository.save(dbTarget);
        logger.info("Target updated successfully with id: {}", savedTarget.getId());

        return  targetMapper.toDto(savedTarget);

    }

    public Student findStudentByEmail(String email) {
        return studentRepository.findStudentByEmail(email).
                orElseThrow(() -> new StudentNotFoundException(String.format
                        (ErrorMessages.STUDENT_NOT_FOUND_WITH_EMAIL, email)));
    }
}
