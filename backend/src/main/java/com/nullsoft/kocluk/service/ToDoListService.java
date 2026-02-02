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
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

import static com.nullsoft.kocluk.exception.ErrorMessages.STUDENT_NOT_FOUND_WITH_EMAIL;
import static com.nullsoft.kocluk.exception.ErrorMessages.TODO_LIST_NOT_FOUND_WITH_ID;

@Service
public class ToDoListService {
    private static final Logger logger = LoggerFactory.getLogger(ToDoListService.class);

    private final ToDoListMapper toDoListMapper;
    private final StudentRepository studentRepository;
    private final ToDoListRepository toDoListRepository;

    public ToDoListService(ToDoListMapper toDoListMapper, StudentRepository studentRepository, ToDoListRepository toDoListRepository) {
        this.toDoListMapper = toDoListMapper;
        this.studentRepository = studentRepository;
        this.toDoListRepository = toDoListRepository;
    }

    public ToDoListResponse create (CreateToDoListRequest createToDoListRequest){
        logger.debug("Creating todo list for student: {}", createToDoListRequest.studentEmail());

        TodoList newTodoList = toDoListMapper.toEntityFromRequest(createToDoListRequest);
        Student dBstudent = studentRepository.findStudentByEmail(createToDoListRequest.studentEmail()).
                orElseThrow(() -> {
                    logger.warn("Todo list creation failed: Student not found with email: {}", createToDoListRequest.studentEmail());
                    return new StudentNotFoundException(String.format(STUDENT_NOT_FOUND_WITH_EMAIL, createToDoListRequest.studentEmail()));
                });
        newTodoList.setStudent(dBstudent);
        TodoList savedTodoList = toDoListRepository.save(newTodoList);
        logger.info("Todo list created successfully with id: {} for student: {}", savedTodoList.getId(), dBstudent.getEmail());

        return toDoListMapper.toResponseFromEntity(savedTodoList);
    }

    public void clearTasks (String id){
        logger.debug("Clearing tasks for todo list with id: {}", id);

        TodoList dbTodoList = toDoListRepository.findById(id).
                orElseThrow(() -> {
                    logger.warn("Clear tasks failed: Todo list not found with id: {}", id);
                    return new ToDoListNotFoundException(String.format(TODO_LIST_NOT_FOUND_WITH_ID,id));
                });
        int taskCount = dbTodoList.getTasks().size();
        dbTodoList.getTasks().clear();
        toDoListRepository.save(dbTodoList);
        logger.info("Cleared {} tasks from todo list with id: {}", taskCount, id);
    }

    public ToDoListResponse getToDoList(String id){
        logger.debug("Fetching todo list with id: {}", id);

        TodoList dbTodoList = toDoListRepository.findById(id).
                orElseThrow(() -> {
                    logger.warn("Todo list not found with id: {}", id);
                    return new ToDoListNotFoundException(String.format(TODO_LIST_NOT_FOUND_WITH_ID,id));
                });
        logger.debug("Todo list found with id: {}", id);
        return toDoListMapper.toResponseFromEntity(dbTodoList);
    }

    public List<ToDoListResponse> getAllToDoListsByStudentEmail(String email){
        logger.debug("Fetching all todo lists for student: {}", email);

        List<ToDoListResponse> todoLists = toDoListRepository.getAllTodoListsByStudentEmail(email).stream()
                .map(toDoListMapper::toResponseFromEntity)
                .collect(Collectors.toList());
        logger.info("Retrieved {} todo lists for student: {}", todoLists.size(), email);

        return todoLists;
    }




}
