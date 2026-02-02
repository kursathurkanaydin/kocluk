package com.nullsoft.kocluk.dto.mapper;

import com.nullsoft.kocluk.dto.request.task.CreateTaskRequest;
import com.nullsoft.kocluk.dto.request.task.UpdateTaskRequest;
import com.nullsoft.kocluk.dto.response.TaskResponse;
import com.nullsoft.kocluk.entity.Task;
import com.nullsoft.kocluk.entity.TaskStatus;
import org.springframework.stereotype.Component;

@Component
public class TaskMapper {

    public Task toEntity(CreateTaskRequest request) {
        Task newTask = new Task();
        newTask.setDescription(request.description());
        newTask.setStatus(TaskStatus.PENDING);
        return newTask;
    }

    public TaskResponse toDto(Task task) {
        return new TaskResponse(
                task.getId(),
                task.getDescription(),
                task.getStatus().name(),
                task.getTodoList().getId(),
                task.getCreatedDate(),
                task.getUpdatedDate()
        );
    }

    public void updateTaskFromRequest(UpdateTaskRequest request, Task task) {
        task.setDescription(request.description());
    }

}
