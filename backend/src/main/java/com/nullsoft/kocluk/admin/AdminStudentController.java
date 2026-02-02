package com.nullsoft.kocluk.admin;

import com.nullsoft.kocluk.dto.response.StudentResponse;
import com.nullsoft.kocluk.service.StudentService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/admin/students")
public class AdminStudentController {
    private final StudentService studentService;

    public AdminStudentController(StudentService studentService) {
        this.studentService = studentService;
    }

    @GetMapping
    public ResponseEntity<List<StudentResponse>> getAllStudents() {
        System.out.println("AdminStudentController: getAllStudents called");
        List<StudentResponse> students = studentService.getAll();
        if (students.isEmpty()) {
            return ResponseEntity.noContent().build();
        }
        return ResponseEntity.ok(students);
    }


    @GetMapping("/count")
    public ResponseEntity<Long> getStudentCount() {
        Long count = studentService.getStudentCount();
        return ResponseEntity.ok(count);
    }

    @GetMapping("/without-coach")
    public ResponseEntity<List<StudentResponse>> getStudentsWithoutCoach() {
        List<StudentResponse> students = studentService.getStudentsWithoutCoach();
        if (students.isEmpty()) {
            return ResponseEntity.noContent().build();
        }
        return ResponseEntity.ok(students);
    }

    @GetMapping("/with-coach")
    public ResponseEntity<List<StudentResponse>> getStudentsWithCoach() {
        List<StudentResponse> students = studentService.getStudentsWithCoach();
        if (students.isEmpty()) {
            return ResponseEntity.noContent().build();
        }
        return ResponseEntity.ok(students);
    }

    @GetMapping("/recently-registered")
    public ResponseEntity<List<StudentResponse>> getRecentlyRegisteredStudents(@RequestParam int limit) {
        List<StudentResponse> students = studentService.getRecentlyRegisteredStudents(limit);
        if (students.isEmpty()) {
            return ResponseEntity.noContent().build();
        }
        return ResponseEntity.ok(students);
    }

    @DeleteMapping("/delete")
    public ResponseEntity<Void> deleteStudent(@RequestParam String studentId) {
        studentService.deleteStudent(studentId);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/health")
    public ResponseEntity<String> healthCheck() {
        return ResponseEntity.ok("AdminStudentController is up and running!");
    }
}
