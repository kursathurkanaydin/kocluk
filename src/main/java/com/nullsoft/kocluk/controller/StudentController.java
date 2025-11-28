package com.nullsoft.kocluk.controller;

import com.nullsoft.kocluk.dto.request.student.UpdateStudentRequest;
import com.nullsoft.kocluk.dto.response.StudentResponse;
import com.nullsoft.kocluk.repository.CoachRepository;
import com.nullsoft.kocluk.service.StudentService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/students")
public class StudentController {
    private final StudentService studentService;
    private final CoachRepository coachRepository;

    public StudentController(StudentService studentService, CoachRepository coachRepository) {
        this.studentService = studentService;
        this.coachRepository = coachRepository;
    }

    @GetMapping
    public ResponseEntity<List<StudentResponse>> getAllStudents() {
        return ResponseEntity.ok(studentService.getAll());
    }

    @GetMapping("/{email}")
    public ResponseEntity<StudentResponse> getStudentByEmail(@PathVariable String email) {
        return ResponseEntity.ok(studentService.getByEmail(email));
    }

    @PostMapping("/update/{email}" )
    public ResponseEntity<StudentResponse> updateStudent(
            @PathVariable String email,
            @RequestBody UpdateStudentRequest request) {
        return ResponseEntity.ok(studentService.updateStudent(email, request));
    }

    @GetMapping("/{studentEmail}/cancel-coach")
    public ResponseEntity<StudentResponse> cancelCoach(@PathVariable String studentEmail){
        return ResponseEntity.ok(studentService.cancelCoach(studentEmail));
    }
}
