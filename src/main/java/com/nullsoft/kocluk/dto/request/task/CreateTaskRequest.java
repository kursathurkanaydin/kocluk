package com.nullsoft.kocluk.dto.request.task;

public record CreateTaskRequest(
        String toDoListId,
        String description
) {
}
