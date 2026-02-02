package com.nullsoft.kocluk.dto.mapper;

import com.nullsoft.kocluk.dto.request.comment.CreateCommentRequest;
import com.nullsoft.kocluk.dto.request.comment.UpdateCommentRequest;
import com.nullsoft.kocluk.dto.response.CommentResponse;
import com.nullsoft.kocluk.entity.Comment;
import org.springframework.stereotype.Component;


import java.time.LocalDateTime;

@Component
public class CommentMapper {
    public Comment toEntity(CreateCommentRequest request) {
        Comment comment = new Comment();
        comment.setContent(request.content());
        comment.setRating(request.rating());
        comment.setCreatedDate(LocalDateTime.now());
        return comment;
    }

    public void update(Comment comment, UpdateCommentRequest request) {
        comment.setContent(request.content());
        comment.setRating(request.rating());
    }


    public CommentResponse toResponse(Comment comment) {
        return new CommentResponse(
                comment.getId(),
                comment.getContent(),
                comment.getRating(),
                comment.getSender().getEmail(),
                comment.getCoach().getEmail(),
                comment.getCreatedDate()
        );
    }
}
