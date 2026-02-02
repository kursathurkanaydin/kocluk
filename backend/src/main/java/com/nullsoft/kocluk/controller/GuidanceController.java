package com.nullsoft.kocluk.controller;

import com.nullsoft.kocluk.dto.request.guidance.CreateGuidanceRequest;
import com.nullsoft.kocluk.dto.response.GuidanceResponse;
import com.nullsoft.kocluk.dto.response.UserGuidanceResponse;
import com.nullsoft.kocluk.service.GuidanceService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.security.Principal;

@RestController
@RequestMapping("/api/v1/guidances")
public class GuidanceController {
    private final GuidanceService guidanceService;

    public GuidanceController(GuidanceService guidanceService) {
        this.guidanceService = guidanceService;
    }

    @PostMapping
    public ResponseEntity<GuidanceResponse> create(@Valid @RequestBody CreateGuidanceRequest request, Principal principal) {
        String currUser = principal.getName();
        return ResponseEntity.ok(guidanceService.create(currUser, request));
    }

    @GetMapping("/user")
    public ResponseEntity<UserGuidanceResponse> getUserGuidances(Principal principal){
        String currUser = principal.getName();
        return ResponseEntity.ok(guidanceService.getUserGuidance(currUser));
    }

    @GetMapping("/accept/{coachEmail}/{guidanceId}")
    public ResponseEntity<GuidanceResponse> acceptGuidanceByCoach(@PathVariable String coachEmail,
                                                                      @PathVariable String guidanceId) {
        GuidanceResponse response = guidanceService.acceptGuidanceByCoach(guidanceId, coachEmail);
        return ResponseEntity.ok(response);
    }

    @GetMapping("/cancel/{studentEmail}/{guidanceId}")
    public ResponseEntity<GuidanceResponse> cancelGuidanceByStudent(@PathVariable String studentEmail,
                                                                    @PathVariable String guidanceId) {
        GuidanceResponse response = guidanceService.cancelGuidance(guidanceId, studentEmail);
        return ResponseEntity.ok(response);

    }

    @GetMapping("/reject/{coachEmail}/{guidanceId}")
    public ResponseEntity<GuidanceResponse> rejectGuidanceByCoach(@PathVariable String coachEmail,
                                                                  @PathVariable String guidanceId) {
        GuidanceResponse response = guidanceService.rejectGuidance(guidanceId, coachEmail);
        return ResponseEntity.ok(response);
    }
}
