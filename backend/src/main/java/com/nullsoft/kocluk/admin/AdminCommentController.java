package com.nullsoft.kocluk.admin;

import com.nullsoft.kocluk.service.CommentService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/v1/admin/comments")
public class AdminCommentController {
    private final CommentService commentService;

    public AdminCommentController(CommentService commentService) {
        this.commentService = commentService;
    }

    @DeleteMapping("{id}")
    public ResponseEntity<Void> deleteComment(@PathVariable String id) {
        commentService.deleteCommentById(id);
        return ResponseEntity.noContent().build();
    }
}
