package com.nullsoft.kocluk.repository;

import com.nullsoft.kocluk.entity.Coach;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface CoachRepository extends JpaRepository<Coach, String> {
    Optional<Coach> findCoachByEmail(String email);
    Optional<Coach> findCoachByPhoneNumber(String phoneNumber);
    boolean existsByEmail(String email);
    boolean existsByPhoneNumber(String phoneNumber);
    List<Coach> findByUniversity(String university);
    List<Coach> findByDepartment(String department);

    List<Coach> findByFirstName(String firstName);
    List<Coach> findByLastName(String lastName);
}
