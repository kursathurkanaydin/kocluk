package com.nullsoft.kocluk.controller;

import com.nullsoft.kocluk.dto.request.task.CreateTaskRequest;
import com.nullsoft.kocluk.dto.request.task.UpdateTaskRequest;
import com.nullsoft.kocluk.dto.response.TaskResponse;
import com.nullsoft.kocluk.entity.Task;
import com.nullsoft.kocluk.service.TargetService;
import com.nullsoft.kocluk.service.TaskService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.context.request.WebRequestInterceptor;

import java.security.Principal;
import java.util.List;

@RestController
@RequestMapping("/api/v1/tasks")
public class TaskController {
    private final TaskService taskService;

    public TaskController(TaskService taskService) {
        this.taskService = taskService;
    }
    @PostMapping
    public ResponseEntity<TaskResponse> addTask(@Valid @RequestBody CreateTaskRequest request) {
        return ResponseEntity.ok(taskService.create(request));
    }

    @PostMapping("/update/{id}")
    public ResponseEntity<TaskResponse> updateTask(@Valid @RequestBody UpdateTaskRequest request, @PathVariable String id) {
        return ResponseEntity.ok(taskService.update(request,id));
    }

    @GetMapping("{id}")
    public ResponseEntity<TaskResponse> getTask(@PathVariable String id) {
        return ResponseEntity.ok(taskService.getTaskById(id));
    }

    @GetMapping("/tasks")
    @PreAuthorize("hasRole('STUDENT')")
    public ResponseEntity<List<TaskResponse>> getAllTasksOfCurrentStudent(Principal principal) {
        return ResponseEntity.ok(taskService.getAllTasksByStudentEmail(principal.getName()));
    }

    @GetMapping("all/{email}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<List<TaskResponse>> getAllByStudentEmail(@PathVariable String email) {
        return ResponseEntity.ok(taskService.getAllTasksByStudentEmail(email));
    }

    @PutMapping("/status/{id}")
    public ResponseEntity<TaskResponse> updateStatus(@PathVariable String id) {
        return ResponseEntity.ok(taskService.setStatus(id));
    }


}
