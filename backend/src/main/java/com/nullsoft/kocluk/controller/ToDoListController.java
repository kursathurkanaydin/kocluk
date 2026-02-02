package com.nullsoft.kocluk.controller;

import com.nullsoft.kocluk.dto.request.todolist.CreateToDoListRequest;
import com.nullsoft.kocluk.dto.response.ToDoListResponse;
import com.nullsoft.kocluk.service.ToDoListService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/todolist")
public class ToDoListController {

    private final ToDoListService toDoListService;

    public ToDoListController(ToDoListService toDoListService) {
        this.toDoListService = toDoListService;
    }

    @GetMapping("/{id}")
    public ResponseEntity<ToDoListResponse> getTodoList(@PathVariable String id){
        return ResponseEntity.ok(toDoListService.getToDoList(id));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteTodoList(@PathVariable String id) {
        toDoListService.clearTasks(id);
        return ResponseEntity.noContent().build();
    }

    @PostMapping
    public ResponseEntity<ToDoListResponse> createToDoList(@Valid @RequestBody CreateToDoListRequest createToDoListRequest){
        return ResponseEntity.ok(toDoListService.create(createToDoListRequest));
    }

    @GetMapping("/all/{email}")
    public ResponseEntity<List<ToDoListResponse>> getAllToDoListsByStudentEmail(@PathVariable String email){
        return ResponseEntity.ok(toDoListService.getAllToDoListsByStudentEmail(email));
    }

}
