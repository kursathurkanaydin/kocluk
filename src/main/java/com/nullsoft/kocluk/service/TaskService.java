package com.nullsoft.kocluk.service;

import com.nullsoft.kocluk.dto.mapper.TaskMapper;
import com.nullsoft.kocluk.dto.request.task.CreateTaskRequest;
import com.nullsoft.kocluk.dto.response.TaskResponse;
import com.nullsoft.kocluk.entity.Task;
import com.nullsoft.kocluk.entity.TodoList;
import com.nullsoft.kocluk.exception.ErrorMessages;
import com.nullsoft.kocluk.exception.TaskNotFoundException;
import com.nullsoft.kocluk.exception.ToDoListNotFoundException;
import com.nullsoft.kocluk.repository.TaskRepository;
import com.nullsoft.kocluk.repository.ToDoListRepository;
import org.springframework.stereotype.Service;

@Service
public class TaskService {
    private final TaskMapper taskMapper;
    private final TaskRepository taskRepository;
    private final ToDoListRepository toDoListRepository;
    public TaskService(TaskMapper taskMapper, TaskRepository taskRepository, ToDoListRepository toDoListRepository) {
        this.taskMapper = taskMapper;
        this.taskRepository = taskRepository;
        this.toDoListRepository = toDoListRepository;
    }

    public TaskResponse create(CreateTaskRequest request) {
        Task newTask = taskMapper.toEntity(request);
        TodoList dbToDoList = findToDoListById(request.toDoListId());
        newTask.setTodoList(dbToDoList);
        dbToDoList.getTasks().add(newTask);
        TodoList updatedToDoList = toDoListRepository.save(dbToDoList);
        Task dbTask = taskRepository.save(newTask);
        return taskMapper.toDto(dbTask);
    }

    public Task findTaskById(String id) {
        return taskRepository.findById(id)
                .orElseThrow(() -> new TaskNotFoundException(
                        String.format(
                                ErrorMessages.TASK_NOT_FOUND_WITH_ID, id
                        )
                ));
    }

    public TodoList findToDoListById(String id) {
        return toDoListRepository.findById(id)
                .orElseThrow(() -> new ToDoListNotFoundException(
                        String.format(
                                ErrorMessages.TODO_LIST_NOT_FOUND_WITH_ID, id
                        )
                ));
    }
}
