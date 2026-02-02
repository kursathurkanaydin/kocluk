package com.nullsoft.kocluk.service;

import com.nullsoft.kocluk.dto.mapper.StudentMapper;
import com.nullsoft.kocluk.dto.request.student.UpdateStudentRequest;
import com.nullsoft.kocluk.dto.response.StudentResponse;
import com.nullsoft.kocluk.entity.Guidance;
import com.nullsoft.kocluk.entity.GuidanceStatus;
import com.nullsoft.kocluk.entity.Student;
import com.nullsoft.kocluk.exception.ErrorMessages;
import com.nullsoft.kocluk.exception.StudentHasNoCoachException;
import com.nullsoft.kocluk.exception.StudentNotFoundException;
import com.nullsoft.kocluk.exception.UserAlreadyExistsException;
import com.nullsoft.kocluk.repository.GuidanceRepository;
import com.nullsoft.kocluk.repository.StudentRepository;
import com.nullsoft.kocluk.repository.UserRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

import static org.springframework.data.domain.Pageable.ofSize;


@Service
public class StudentService {
    private static final Logger logger = LoggerFactory.getLogger(StudentService.class);

    private final StudentRepository studentRepository;
    private final StudentMapper studentMapper;
    private final UserRepository userRepository;
    private final GuidanceRepository guidanceRepository;

    public StudentService(
            StudentRepository studentRepository,
            StudentMapper studentMapper,
            UserRepository userRepository,
            GuidanceRepository guidanceRepository
    ){
        this.studentRepository = studentRepository;
        this.studentMapper = studentMapper;
        this.userRepository = userRepository;
        this.guidanceRepository = guidanceRepository;
    }

    public StudentResponse updateStudent(String email, UpdateStudentRequest request){
        logger.debug("Updating student with email: {}", email);

        Student student =  findByEmail(email);
        if (!request.phoneNumber().isEmpty() && !request.phoneNumber().equals(student.getPhoneNumber()) && userRepository.existsByPhoneNumber(request.phoneNumber())) {
            logger.warn("Update failed: Phone number already exists: {}", request.phoneNumber());
            throw new UserAlreadyExistsException(String.format(
                    ErrorMessages.USER_ALREADY_EXISTS_WITH_PHONE_NUMBER, request.phoneNumber()
            ));
        }
        if (!request.email().isEmpty() && !request.email().equals(student.getEmail()) && userRepository.existsByEmail(request.email())) {
            logger.warn("Update failed: Email already exists: {}", request.email());
            throw new UserAlreadyExistsException(String.format(
                    ErrorMessages.USER_ALREADY_EXISTS_WITH_EMAIL, request.email()
            ));
        }
        studentMapper.updateStudentFromRequest(request, student);
        Student updatedStudent = studentRepository.save(student);
        logger.info("Student updated successfully with email: {}, id: {}", updatedStudent.getEmail(), updatedStudent.getId());

        return studentMapper.toStudentResponseFromStudent(updatedStudent);
    }

    public StudentResponse getByEmail(String email){
        logger.debug("Fetching student with email: {}", email);
        Student student = findByEmail(email);
        logger.debug("Student found with email: {}", email);
        return studentMapper.toStudentResponseFromStudent(student);
    }

    public List<StudentResponse> getAll() {
        logger.debug("Fetching all students");
        List<StudentResponse> students = studentRepository.findAll().stream()
                .map(studentMapper::toStudentResponseFromStudent)
                .collect(Collectors.toList());
        logger.info("Retrieved {} students", students.size());
        return students;
    }

    public StudentResponse cancelCoach(String currentStudent) {
        logger.debug("Canceling coach for student with email: {}", currentStudent);

        Student student = findByEmail(currentStudent);
        if (student.getCoach() == null) {
            logger.warn("Cancel coach failed: Student has no coach with email: {}", student.getEmail());
            throw new StudentHasNoCoachException(String.format(
                    ErrorMessages.STUDENT_HAS_NOT_COACH_WITH_EMAIL,student.getEmail()
            ));
        }

        // Find and cancel the accepted guidance
        String coachEmail = student.getCoach().getEmail();
        Guidance acceptedGuidance = guidanceRepository.findAcceptedGuidanceByStudentAndCoach(
                student.getEmail(), coachEmail);
        if (acceptedGuidance != null) {
            acceptedGuidance.setStatus(GuidanceStatus.CANCELLED);
            guidanceRepository.save(acceptedGuidance);
            logger.info("Guidance cancelled for student: {} and coach: {}", student.getEmail(), coachEmail);
        } else {
            logger.warn("No accepted guidance found for student: {} and coach: {}", student.getEmail(), coachEmail);
        }

        student.setCoach(null);
        Student updatedStudent = studentRepository.save(student);
        logger.info("Coach cancelled successfully for student with email: {}", updatedStudent.getEmail());

        return studentMapper.toStudentResponseFromStudent(updatedStudent);
    }

    public Student findByEmail(String email) {
        return studentRepository.findStudentByEmail(email).
                orElseThrow(() -> new StudentNotFoundException(String.format
                        (ErrorMessages.STUDENT_NOT_FOUND_WITH_EMAIL, email)));
    }


    public Long getStudentCount() {
        return studentRepository.count();
    }

    public List<StudentResponse> getStudentsWithoutCoach() {
        logger.debug("Fetching students without coach");
        List<StudentResponse> students = studentRepository.findByCoachIsNull().stream()
                .map(studentMapper::toStudentResponseFromStudent)
                .collect(Collectors.toList());
        logger.info("Retrieved {} students without coach", students.size());
        return students;
    }

    public List<StudentResponse> getStudentsWithCoach() {
        logger.debug("Fetching students with coach");
        List<StudentResponse> students = studentRepository.findAll().stream()
                .filter(student -> student.getCoach() != null)
                .map(studentMapper::toStudentResponseFromStudent)
                .collect(Collectors.toList());
        logger.info("Retrieved {} students with coach", students.size());
        return students;
    }

    public List<StudentResponse> getRecentlyRegisteredStudents(int limit) {
        logger.debug("Fetching recently registered students with limit: {}", limit);
        List<Student> recentStudents = studentRepository.findAllByOrderByCreatedDateDesc();
        System.out.println("Total recent students found: " + recentStudents.size());
        List<StudentResponse> students = recentStudents.stream().limit(limit)
                .map(studentMapper::toStudentResponseFromStudent)
                .collect(Collectors.toList());
        logger.info("Retrieved {} recently registered students", students.size());
        return students;
    }

    public void deleteStudent(String studentId) {
        logger.debug("Deleting student with id: {}", studentId);
        studentRepository.deleteById(studentId);
        logger.info("Student deleted successfully with id: {}", studentId);
    }
}
