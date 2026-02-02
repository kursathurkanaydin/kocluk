package com.nullsoft.kocluk.controller;

import com.nullsoft.kocluk.dto.request.student.UpdateStudentRequest;
import com.nullsoft.kocluk.dto.response.StudentResponse;
import com.nullsoft.kocluk.repository.CoachRepository;
import com.nullsoft.kocluk.service.StudentService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.security.Principal;
import java.util.List;

@RestController
@RequestMapping("/api/v1/students")
public class StudentController {
    private final StudentService studentService;

    public StudentController(StudentService studentService, CoachRepository coachRepository) {
        this.studentService = studentService;
    }

    @GetMapping("/me")
    public ResponseEntity<StudentResponse> getProfile(Principal principal) {
        String currentUser = principal.getName();
        return ResponseEntity.ok(studentService.getByEmail(currentUser));
    }

    @PostMapping("/update/{email}" )
    public ResponseEntity<StudentResponse> updateStudent(
            Principal principal,
            @Valid @RequestBody UpdateStudentRequest request) {
        String currentUser = principal.getName();
        return ResponseEntity.ok(studentService.updateStudent(currentUser, request));
    }

    @GetMapping("/cancel-coach")
    public ResponseEntity<StudentResponse> cancelCoach(Principal principal){
        String currentUser = principal.getName();
        return ResponseEntity.ok(studentService.cancelCoach(currentUser));
    }
}
