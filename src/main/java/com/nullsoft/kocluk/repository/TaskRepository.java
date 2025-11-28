package com.nullsoft.kocluk.repository;


import com.nullsoft.kocluk.entity.Task;
import org.springframework.data.jpa.repository.JpaRepository;

public interface TaskRepository extends JpaRepository<Task, String> {
}
