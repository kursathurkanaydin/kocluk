package com.nullsoft.kocluk.repository;

import com.nullsoft.kocluk.entity.Comment;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface CommentRepository extends JpaRepository<Comment,String> {
    List<Comment> findAllByCoachEmail(String coachEmail);
}
