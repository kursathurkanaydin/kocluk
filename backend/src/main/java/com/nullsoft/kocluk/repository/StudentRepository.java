package com.nullsoft.kocluk.repository;

import com.nullsoft.kocluk.entity.Student;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Collection;
import java.util.List;
import java.util.Optional;

public interface StudentRepository extends JpaRepository<Student, String> {
    Optional<Student> findById(String id);
    Optional<Student> findStudentByEmail(String email);
    Optional<Student> findStudentByPhoneNumber(String phoneNumber);
    boolean existsByEmail(String email);
    boolean existsByPhoneNumber(String phoneNumber);

    List<Student> findByCoachIsNull();

    List<Student> findTopByOrderByCreatedDateDesc();
    List<Student> findAllByOrderByCreatedDateDesc();
}
