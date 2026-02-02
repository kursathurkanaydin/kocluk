package com.nullsoft.kocluk.dto.mapper;

import com.nullsoft.kocluk.dto.request.todolist.CreateToDoListRequest;
import com.nullsoft.kocluk.dto.response.ToDoListResponse;
import com.nullsoft.kocluk.entity.TodoList;
import org.springframework.stereotype.Component;


@Component
public class ToDoListMapper {
    private final TaskMapper taskMapper;

    public ToDoListMapper(TaskMapper taskMapper) {
        this.taskMapper = taskMapper;
    }

    public TodoList toEntityFromRequest(CreateToDoListRequest request){
        TodoList todoList = new TodoList();
        return todoList;
    }

    public ToDoListResponse toResponseFromEntity(TodoList todolist){
        return new  ToDoListResponse(
                todolist.getId(),
                todolist.getStudent().getEmail(),
                todolist.getTasks().stream().map(taskMapper::toDto).toList()
        );

    }
}
