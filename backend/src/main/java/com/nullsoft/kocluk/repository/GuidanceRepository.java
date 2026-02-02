package com.nullsoft.kocluk.repository;

import com.nullsoft.kocluk.entity.Guidance;
import com.nullsoft.kocluk.entity.GuidanceStatus;
import jakarta.validation.constraints.NotBlank;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;

public interface GuidanceRepository extends JpaRepository<Guidance, String> {

    @Query("SELECT g FROM Guidance g WHERE g.student.email = :email")
    List<Guidance> findByStudentEmail(String email);

    @Query("SELECT g FROM Guidance g WHERE g.coach.email = :email")
    List<Guidance> findByCoachEmail(String email);

    @Query("select g from Guidance g where g.coach.id = :coachId and g.active = true" )
    List<Guidance> findActiveGuidancesByCoachId(String coachId);

    @Query("select g from Guidance g where g.student.id = :studentId and g.active = true" )
    List<Guidance> findActiveGuidancesByStudentId(String studentId);

    @Query("select g from Guidance g where g.student.email = :email and g.coach.email = :coachEmail")
    Guidance findByStudentEmailAndCoachEmail(String email, String coachEmail);

    @Query("select g from Guidance g where g.student.email = :email or g.coach.email = :coachEmail")
    List<Guidance> findByStudentEmailOrCoachEmail(String email, String coachEmail);

    @Query("select g from Guidance g where g.active = true and g.student.email = :email")
    List<Guidance> findActiveGuidanceByStudentEmail(String email);

    @Query("select g from Guidance g where g.student.email = :studentEmail and g.coach.email = :coachEmail and g.status = :status")
    Guidance findGuidanceByStudentAndCoachAndStatus(String studentEmail, String coachEmail, GuidanceStatus status);

    @Query("select g from Guidance g where g.student.email = :email and g.coach.email = :coachEmail and g.status = 'ACCEPTED'")
    Guidance findAcceptedGuidanceByStudentAndCoach(String email, String coachEmail);

    @Query("select case when count(g) > 0 then true else false end from Guidance g where g.student.email = :senderEmail and g.coach.email = :s")
    boolean existsByStudentAndCoachEmail(String senderEmail, @NotBlank(message = "Coach email is required") String s);
}
