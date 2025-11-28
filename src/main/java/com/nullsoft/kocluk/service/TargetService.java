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
import org.springframework.stereotype.Service;

@Service
public class TargetService {
    private final TargetMapper targetMapper;
    private final TargetRepository targetRepository;
    private final StudentRepository studentRepository;


    public TargetService(TargetMapper targetMapper, TargetRepository targetRepository, StudentRepository studentRepository) {
        this.targetMapper = targetMapper;
        this.targetRepository = targetRepository;
        this.studentRepository = studentRepository;
    }

    public TargetResponse create(CreateTargetRequest createTargetRequest, String currentUserEmail){
        Target target = targetMapper.toEntity(createTargetRequest);
        Student dbStudent = findStudentByEmail(currentUserEmail);
        target.setStudent(dbStudent);
        Target savedTarget = targetRepository.save(target);
        return  targetMapper.toDto(savedTarget);
    }

    public TargetResponse update(UpdateTargetRequest updateTargetRequest){
        Target dbTarget = targetRepository.findById(updateTargetRequest.id()).
                orElseThrow(() -> new TargetNotFoundException(String.format
                        (ErrorMessages.TARGET_NOT_FOUND_WITH_ID, updateTargetRequest.id())));
        targetMapper.toEntityFromUpdateRequest(updateTargetRequest, dbTarget);
        Target savedTarget = targetRepository.save(dbTarget);
        return  targetMapper.toDto(savedTarget);

    }

    public Student findStudentByEmail(String email) {
        return studentRepository.findStudentByEmail(email).
                orElseThrow(() -> new StudentNotFoundException(String.format
                        (ErrorMessages.STUDENT_NOT_FOUND_WITH_EMAIL, email)));
    }
}
