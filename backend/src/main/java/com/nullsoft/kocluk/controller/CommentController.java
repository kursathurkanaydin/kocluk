package com.nullsoft.kocluk.controller;

import com.nullsoft.kocluk.dto.request.comment.CreateCommentRequest;
import com.nullsoft.kocluk.dto.request.comment.UpdateCommentRequest;
import com.nullsoft.kocluk.dto.response.CommentResponse;
import com.nullsoft.kocluk.service.CommentService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.security.Principal;
import java.util.List;

@RestController
@RequestMapping("/api/v1/comments")
public class CommentController {
    private final CommentService commentService;

    public CommentController(CommentService commentService) {
        this.commentService = commentService;
    }


    @PostMapping
    @PreAuthorize("hasRole('STUDENT')")
    public ResponseEntity<CommentResponse> createComment(@Valid @RequestBody CreateCommentRequest request, Principal principal) {
        String currentUser = principal.getName();
        return ResponseEntity.ok(commentService.createComment(request, currentUser));
    }

    @PutMapping("/{commentId}")
    @PreAuthorize("hasRole('STUDENT')")
    public ResponseEntity<CommentResponse> updateComment(@Valid @RequestBody UpdateCommentRequest request, Principal principal, @PathVariable String commentId) {
        String currentUser = principal.getName();
        return ResponseEntity.ok(commentService.updateComment(commentId, request, currentUser));
    }

    @DeleteMapping("/{commentId}")
    @PreAuthorize("hasRole('STUDENT')")
    public ResponseEntity<Void> deleteComment(@PathVariable String commentId, Principal principal) {
        String currentUser = principal.getName();
        commentService.deleteOwnComment(commentId, currentUser);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/{commentId}")
    public ResponseEntity<CommentResponse> getCommentById(@PathVariable String commentId) {
        return ResponseEntity.ok(commentService.getCommentById(commentId));
    }

    @GetMapping("/coachs/{email}")
    public ResponseEntity<List<CommentResponse>> getAllCommentsByCoachEmail(@PathVariable String email) {
        return ResponseEntity.ok(commentService.getAllCommentsByCoachEmail(email));
    }


}
