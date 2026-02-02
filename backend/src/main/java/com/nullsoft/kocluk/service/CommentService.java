package com.nullsoft.kocluk.service;

import com.nullsoft.kocluk.dto.mapper.CommentMapper;
import com.nullsoft.kocluk.dto.request.comment.CreateCommentRequest;
import com.nullsoft.kocluk.dto.request.comment.UpdateCommentRequest;
import com.nullsoft.kocluk.dto.response.CommentResponse;
import com.nullsoft.kocluk.entity.Coach;
import com.nullsoft.kocluk.entity.Comment;
import com.nullsoft.kocluk.entity.Guidance;
import com.nullsoft.kocluk.entity.Student;
import com.nullsoft.kocluk.exception.*;
import com.nullsoft.kocluk.repository.CoachRepository;
import com.nullsoft.kocluk.repository.CommentRepository;
import com.nullsoft.kocluk.repository.GuidanceRepository;
import com.nullsoft.kocluk.repository.StudentRepository;
import jakarta.transaction.Transactional;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

import java.security.Principal;
import java.util.List;

@Service
public class CommentService {
    private static final Logger logger = LoggerFactory.getLogger(CommentService.class);

    private final CommentRepository commentRepository;
    private final StudentRepository studentRepository;
    private final CoachRepository coachRepository;
    private final GuidanceRepository guidanceRepository;
    private final CommentMapper commentMapper;

    public CommentService(CommentRepository commentRepository, StudentRepository studentRepository, CoachRepository coachRepository, GuidanceRepository guidanceRepository, CommentMapper commentMapper) {
        this.commentRepository = commentRepository;
        this.studentRepository = studentRepository;
        this.coachRepository = coachRepository;
        this.guidanceRepository = guidanceRepository;
        this.commentMapper = commentMapper;
    }

    @Transactional
    public CommentResponse createComment(CreateCommentRequest request, String senderEmail) {
        logger.debug("Creating comment request from student: {} to coach: {}", senderEmail, request.coachEmail());
        Student student = findStudentByEmail(senderEmail);
        Coach coach = findCoachByEmail(request.coachEmail());
//        Guidance guidance = findGuidanceByStudentAndCoachEmail(senderEmail, request.coachEmail());
        if(!guidanceRepository.existsByStudentAndCoachEmail(senderEmail, request.coachEmail())) {
            logger.warn("Create comment failed: Student {} is not authorized to comment coach {}", coach.getUsername(), student.getUsername());
            throw new NotAuthorizedException(String.format(ErrorMessages.SENDER_CANNOT_COMMENT_COACH_WITH_EMAIL, senderEmail, request.coachEmail()));
        }

        Comment comment = commentMapper.toEntity(request);
        comment.setSender(student);
        comment.setCoach(coach);
        Comment savedComment = commentRepository.save(comment);
        logger.info("Comment created successfully with id: {}, student: {}, coach: {}",
                savedComment.getId(), senderEmail, request.coachEmail());
        updateCoachRankings(request.coachEmail());
        return commentMapper.toResponse(savedComment);
    }

    @Transactional
    public CommentResponse updateComment(String commentId, UpdateCommentRequest request, String senderEmail) {
        Comment comment = findCommentById(commentId);
        if(comment.getSender() == null || !comment.getSender().getEmail().equals(senderEmail)) {
            logger.warn("Update comment failed: Student {} is not authorized to update comment {}", senderEmail, commentId);
            throw new NotAuthorizedException(String.format(ErrorMessages.SENDER_CANNOT_UPDATE_COMMENT_WITH_ID, senderEmail, comment.getId()));
        }

        commentMapper.update(comment, request);
        Comment updatedComment = commentRepository.save(comment);
        updateCoachRankings(comment.getCoach().getEmail());
        logger.info("Comment updated successfully with id: {}, student: {}, coach: {}",
                updatedComment.getId(), senderEmail, comment.getCoach().getEmail());

        return commentMapper.toResponse(updatedComment);
    }


    @Transactional
    public void updateCoachRankings(String coachEmail) {
        Coach coach = findCoachByEmail(coachEmail);

        Double avg = commentRepository.findAverageRatingByCoachEmail(coachEmail);

        double finalRate = avg == null
                ? 0.0
                : Math.round(avg * 10.0) / 10.0;

        coach.setRate(finalRate);
        coachRepository.save(coach);

        logger.info("Coach {} ratings updated to {}", coachEmail, finalRate);
    }


    @Transactional
    public void deleteOwnComment(String commentId, String senderEmail) {
        Comment comment = findCommentById(commentId);
        if(comment.getSender() == null || !comment.getSender().getEmail().equals(senderEmail)) {
            logger.warn("Delete comment failed: Student {} is not authorized to delete comment {}", senderEmail, commentId);
            throw new NotAuthorizedException(String.format(ErrorMessages.SENDER_CANNOT_UPDATE_COMMENT_WITH_ID, senderEmail, comment.getId()));
        }

        commentRepository.delete(comment);
        updateCoachRankings(comment.getCoach().getEmail());
        logger.info("Comment deleted successfully with id: {}, student: {}, coach: {}",
                comment.getId(),senderEmail, comment.getCoach().getEmail());
    }

    @Transactional
    public void deleteCommentById(String commentId) {
        Comment comment = findCommentById(commentId);
        commentRepository.delete(comment);
        updateCoachRankings(comment.getCoach().getEmail());
        logger.info("Comment deleted successfully with id: {}", comment.getId());
    }

    public CommentResponse getCommentById(String commentId) {
        Comment comment = findCommentById(commentId);
        logger.debug("Fetched comment with id: {}", commentId);
        return commentMapper.toResponse(comment);
    }

    public List<CommentResponse> getAllCommentsByCoachEmail(String coachEmail) {
        List<Comment> comments = commentRepository.findAllByCoachEmail(coachEmail);
        logger.debug("Fetched {} comments for coach with email: {}", comments.size(), coachEmail);
        return comments.stream()
                .map(commentMapper::toResponse)
                .toList();
    }




    public Comment findCommentById(String commentId) {
        return commentRepository.findById(commentId)
                .orElseThrow(() -> new CommentNotFoundException(
                        String.format(ErrorMessages.TARGET_NOT_FOUND_WITH_ID, commentId)
                ));
    }
    public Coach findCoachByEmail(String email) {
        return coachRepository.findCoachByEmail(email)
                .orElseThrow(() -> new CoachNotFoundException(
                        String.format(ErrorMessages.COACH_NOT_FOUND_WITH_EMAIL, email)
                ) );
    }

    public Student findStudentByEmail(String email) {
        return studentRepository.findStudentByEmail(email)
                .orElseThrow(() -> new StudentNotFoundException(
                        String.format(ErrorMessages.STUDENT_NOT_FOUND_WITH_EMAIL, email)
                ) );
    }

    public Guidance findGuidanceByStudentAndCoachEmail(String studentEmail, String coachEmail) {
        return guidanceRepository.findByStudentEmailAndCoachEmail(studentEmail, coachEmail);
    }
}
