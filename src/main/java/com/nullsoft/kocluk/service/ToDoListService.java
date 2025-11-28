package com.nullsoft.kocluk.service;

import com.nullsoft.kocluk.dto.mapper.ToDoListMapper;
import com.nullsoft.kocluk.dto.request.todolist.CreateToDoListRequest;
import com.nullsoft.kocluk.dto.response.ToDoListResponse;
import com.nullsoft.kocluk.entity.Student;
import com.nullsoft.kocluk.entity.TodoList;
import com.nullsoft.kocluk.exception.StudentNotFoundException;
import com.nullsoft.kocluk.exception.ToDoListNotFoundException;
import com.nullsoft.kocluk.repository.StudentRepository;
import com.nullsoft.kocluk.repository.ToDoListRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

import static com.nullsoft.kocluk.exception.ErrorMessages.STUDENT_NOT_FOUND_WITH_EMAIL;
import static com.nullsoft.kocluk.exception.ErrorMessages.TODO_LIST_NOT_FOUND_WITH_ID;

@Service
public class ToDoListService {


    private final ToDoListMapper toDoListMapper;
    private final StudentRepository studentRepository;
    private final ToDoListRepository toDoListRepository;

    public ToDoListService(ToDoListMapper toDoListMapper, StudentRepository studentRepository, ToDoListRepository toDoListRepository) {
        this.toDoListMapper = toDoListMapper;
        this.studentRepository = studentRepository;
        this.toDoListRepository = toDoListRepository;
    }

    public ToDoListResponse create (CreateToDoListRequest createToDoListRequest){
        TodoList newTodoList = toDoListMapper.toEntityFromRequest(createToDoListRequest);
        Student dBstudent = studentRepository.findStudentByEmail(createToDoListRequest.studentEmail()).
                orElseThrow(() -> new StudentNotFoundException(String.format(STUDENT_NOT_FOUND_WITH_EMAIL, createToDoListRequest.studentEmail())));
        newTodoList.setStudent(dBstudent);
        TodoList savedTodoList = toDoListRepository.save(newTodoList);
        return toDoListMapper.toResponseFromEntity(savedTodoList);
    }

    public void clearTasks (String id){
        TodoList dbTodoList = toDoListRepository.findById(id).
                orElseThrow(() -> new ToDoListNotFoundException(String.format(TODO_LIST_NOT_FOUND_WITH_ID,id)));
        dbTodoList.getTasks().clear();
    }

    public ToDoListResponse getToDoList(String id){
        TodoList dbTodoList = toDoListRepository.findById(id).
                orElseThrow(() -> new ToDoListNotFoundException(String.format(TODO_LIST_NOT_FOUND_WITH_ID,id)));
        return toDoListMapper.toResponseFromEntity(dbTodoList);
    }

    public List<ToDoListResponse> getAllToDoListsByStudentEmail(String email){
        return toDoListRepository.getAllTodoListsByStudentEmail(email).stream().map(toDoListMapper::toResponseFromEntity).collect(Collectors.toList());
    }




}
