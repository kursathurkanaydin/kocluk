package com.nullsoft.kocluk.repository;


import com.nullsoft.kocluk.dto.response.TaskResponse;
import com.nullsoft.kocluk.entity.Task;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;
import java.util.Optional;

public interface TaskRepository extends JpaRepository<Task, String> {
    @Query("Select t from Task t where t.todoList.student.email = :email ")
    List<Task> getAllTasksByStudentEmail(String email);
}
