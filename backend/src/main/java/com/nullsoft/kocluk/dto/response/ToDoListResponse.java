package com.nullsoft.kocluk.dto.response;

import java.util.List;

public record ToDoListResponse (
        String id,
        String studentEmail,
        List<TaskResponse> tasks
){

}
