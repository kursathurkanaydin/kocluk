package com.nullsoft.kocluk.admin;

import com.nullsoft.kocluk.dto.response.CoachResponse;
import com.nullsoft.kocluk.service.CoachService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/admin/coaches")
public class AdminCoachController {
    private final CoachService coachService;

    public AdminCoachController(CoachService coachService) {
        this.coachService = coachService;
    }

    @GetMapping
    public ResponseEntity<List<CoachResponse>> getAllCoaches() {
        List<CoachResponse> coaches = coachService.getAll();
        if (coaches.isEmpty()) {
            return ResponseEntity.noContent().build();
        }
        return ResponseEntity.ok(coaches);
    }

    @GetMapping("/count")
    public ResponseEntity<Long> getCoachCount() {
        Long count = coachService.getCoachCount();
        return ResponseEntity.ok(count);
    }

    @GetMapping("/recently-registered")
    public ResponseEntity<List<CoachResponse>> getRecentlyRegisteredCoaches(@RequestParam int limit) {
        List<CoachResponse> coaches = coachService.getRecentlyRegisteredCoaches(limit);
        if (coaches.isEmpty()) {
            return ResponseEntity.noContent().build();
        }
        return ResponseEntity.ok(coaches);
    }

    @DeleteMapping("/delete")
    public ResponseEntity<Void> deleteCoach(@RequestParam String coachId) {
        coachService.deleteCoach(coachId);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/health")
    public ResponseEntity<String> healthCheck() {
        return ResponseEntity.ok("AdminCoachController is up and running!");
    }
}
