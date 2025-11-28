package com.nullsoft.kocluk.service;

import com.nullsoft.kocluk.dto.mapper.StudentMapper;
import com.nullsoft.kocluk.dto.request.student.UpdateStudentRequest;
import com.nullsoft.kocluk.dto.response.StudentResponse;
import com.nullsoft.kocluk.entity.Student;
import com.nullsoft.kocluk.exception.ErrorMessages;
import com.nullsoft.kocluk.exception.StudentHasNoCoachException;
import com.nullsoft.kocluk.exception.StudentNotFoundException;
import com.nullsoft.kocluk.repository.StudentRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;


@Service
public class StudentService {
    private final StudentRepository studentRepository;
    private final StudentMapper studentMapper;

    public StudentService(
            StudentRepository studentRepository,
            StudentMapper studentMapper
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
        Student student = findByEmail(email);
        return studentMapper.toStudentResponseFromStudent(student);
    }

    public List<StudentResponse> getAll() {
        return studentRepository.findAll().stream()
                .map(studentMapper::toStudentResponseFromStudent)
                .collect(Collectors.toList());
    }

    public StudentResponse cancelCoach(String currentStudent) {
        Student student = findByEmail(currentStudent);
        if (student.getCoach() == null) {
            throw new StudentHasNoCoachException(String.format(
                    ErrorMessages.STUDENT_HAS_NOT_COACH_WITH_EMAIL,student.getEmail()
            ));
        }
        student.setCoach(null);
        Student updatedStudent = studentRepository.save(student);
        return studentMapper.toStudentResponseFromStudent(updatedStudent);
    }

    public Student findByEmail(String email) {
        return studentRepository.findStudentByEmail(email).
                orElseThrow(() -> new StudentNotFoundException(String.format
                        (ErrorMessages.STUDENT_NOT_FOUND_WITH_EMAIL, email)));
    }


}
