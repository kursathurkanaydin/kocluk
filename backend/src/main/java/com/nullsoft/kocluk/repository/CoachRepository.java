package com.nullsoft.kocluk.repository;

import com.nullsoft.kocluk.entity.Coach;
import jakarta.validation.constraints.NotBlank;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.Collection;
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

    @Query("SELECT c FROM Coach c WHERE " +
            "(:department IS NULL OR c.department = :department) AND " +
            "(:university IS NULL OR c.university = :university) AND " +
            "(:firstName IS NULL OR LOWER(c.firstName) LIKE LOWER(CONCAT('%', :firstName, '%'))) AND " +
            "(:lastName IS NULL OR LOWER(c.lastName) LIKE LOWER(CONCAT('%', :lastName, '%')))")
    List<Coach> searchCoaches(
            @Param("department") String department,
            @Param("university") String university,
            @Param("firstName") String firstName,
            @Param("lastName") String lastName
    );

    List<Coach> findAllByOrderByCreatedDateDesc(int limit);

}
