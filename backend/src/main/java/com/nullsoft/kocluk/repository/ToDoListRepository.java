package com.nullsoft.kocluk.repository;

import com.nullsoft.kocluk.entity.Task;
import com.nullsoft.kocluk.entity.TodoList;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;

public interface ToDoListRepository extends JpaRepository<TodoList, String> {
    @Query("Select t from TodoList t where t.student.email = :email ")
    List<TodoList> getAllTodoListsByStudentEmail(String email);
}
