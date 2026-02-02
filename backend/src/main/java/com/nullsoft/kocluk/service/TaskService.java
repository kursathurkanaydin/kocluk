package com.nullsoft.kocluk.service;

import com.nullsoft.kocluk.dto.mapper.TaskMapper;
import com.nullsoft.kocluk.dto.request.task.CreateTaskRequest;
import com.nullsoft.kocluk.dto.request.task.UpdateTaskRequest;
import com.nullsoft.kocluk.dto.response.TaskResponse;
import com.nullsoft.kocluk.entity.Student;
import com.nullsoft.kocluk.entity.Task;
import com.nullsoft.kocluk.entity.TaskStatus;
import com.nullsoft.kocluk.entity.TodoList;
import com.nullsoft.kocluk.exception.ErrorMessages;
import com.nullsoft.kocluk.exception.StudentNotFoundException;
import com.nullsoft.kocluk.exception.TaskNotFoundException;
import com.nullsoft.kocluk.exception.ToDoListNotFoundException;
import com.nullsoft.kocluk.repository.StudentRepository;
import com.nullsoft.kocluk.repository.TaskRepository;
import com.nullsoft.kocluk.repository.ToDoListRepository;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.stream.Collectors;
@Service
public class TaskService {
    private final TaskMapper taskMapper;
    private final TaskRepository taskRepository;
    private final ToDoListRepository toDoListRepository;
    private final StudentRepository studentRepository;

    public TaskService(TaskMapper taskMapper, TaskRepository taskRepository, ToDoListRepository toDoListRepository, StudentRepository studentRepository) {
        this.taskMapper = taskMapper;
        this.taskRepository = taskRepository;
        this.toDoListRepository = toDoListRepository;

        this.studentRepository = studentRepository;
    }

    public TaskResponse create(CreateTaskRequest request) {
        Task newTask = taskMapper.toEntity(request);
        TodoList dbToDoList = findToDoListById(request.toDoListId());
        newTask.setTodoList(dbToDoList);
        dbToDoList.getTasks().add(newTask);
        Task dbTask = taskRepository.save(newTask);
        return taskMapper.toDto(dbTask);
    }

    public TaskResponse update(UpdateTaskRequest request,String id) {
        Task dBTask = findTaskById(id);
        taskMapper.updateTaskFromRequest(request, dBTask);
        Task savedTask = taskRepository.save(dBTask);
        return taskMapper.toDto(savedTask);

    }

    public TaskResponse getTaskById(String id) {
        return taskMapper.toDto(findTaskById(id));
    }

    public List<TaskResponse> getAllTasksByStudentEmail(String email) {
        return taskRepository.getAllTasksByStudentEmail(email).stream().map(taskMapper::toDto).collect(Collectors.toList());
    }

    public TaskResponse setStatus(String id) {
        Task task = findTaskById(id);
        if (task.getStatus() == TaskStatus.DONE) {
            task.setStatus(TaskStatus.PENDING);
        } else if (task.getStatus() == TaskStatus.PENDING) {
            task.setStatus(TaskStatus.DONE);
        }

        taskRepository.save(task);
        return taskMapper.toDto(task);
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

