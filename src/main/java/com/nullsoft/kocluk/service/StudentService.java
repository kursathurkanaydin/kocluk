package com.nullsoft.kocluk.service;

import com.nullsoft.kocluk.dto.mapper.StudentMapper;
import com.nullsoft.kocluk.dto.request.student.UpdateStudentRequest;
import com.nullsoft.kocluk.dto.response.StudentResponse;
import com.nullsoft.kocluk.entity.Student;
import com.nullsoft.kocluk.exception.ErrorMessages;
import com.nullsoft.kocluk.exception.StudentNotFoundException;
import com.nullsoft.kocluk.repository.StudentRepository;
import com.nullsoft.kocluk.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;


@Service
public class StudentService {
    private final StudentRepository studentRepository;
    private final StudentMapper studentMapper;

    public StudentService(
            StudentRepository studentRepository,
            StudentMapper studentMapper,
            UserRepository userRepository
    ){
        this.studentRepository = studentRepository;
        this.studentMapper = studentMapper;
    }

    public StudentResponse updateStudent(String email, UpdateStudentRequest request){
        Student student =  studentRepository.findStudentByEmail(email).
                orElseThrow(() -> new StudentNotFoundException(String.format
                        (ErrorMessages.STUDENT_NOT_FOUND_WITH_EMAIL, email)));
        studentMapper.updateStudentFromRequest(request, student);
        Student updatedStudent = studentRepository.save(student);
        return studentMapper.toStudentResponseFromStudent(updatedStudent);


    }

    public StudentResponse getByEmail(String email){
        Student student = studentRepository.findStudentByEmail(email).
                orElseThrow(() -> new StudentNotFoundException(String.format
                        (ErrorMessages.STUDENT_NOT_FOUND_WITH_EMAIL, email)));
        return studentMapper.toStudentResponseFromStudent(student);
    }

    public List<StudentResponse> getAll() {
        return studentRepository.findAll().stream()
                .map(studentMapper::toStudentResponseFromStudent)
                .collect(Collectors.toList());
    }


}
