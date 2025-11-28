package com.nullsoft.kocluk.repository;

import com.nullsoft.kocluk.entity.TodoList;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ToDoListRepository extends JpaRepository<TodoList, String> {
}
