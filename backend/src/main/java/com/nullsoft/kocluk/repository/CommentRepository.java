package com.nullsoft.kocluk.repository;

import com.nullsoft.kocluk.entity.Comment;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;

public interface CommentRepository extends JpaRepository<Comment,String> {
    List<Comment> findAllByCoachEmail(String coachEmail);

    @Query("""
    SELECT AVG(c.rating)
    FROM Comment c
    WHERE c.coach.email = :email
""")
    Double findAverageRatingByCoachEmail(String email);
}
