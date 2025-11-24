package com.nullsoft.kocluk.controller;

import com.nullsoft.kocluk.dto.request.guidance.CreateGuidanceRequest;
import com.nullsoft.kocluk.dto.response.GuidanceResponse;
import com.nullsoft.kocluk.dto.response.UserGuidanceResponse;
import com.nullsoft.kocluk.service.GuidanceService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/guidances")
public class GuidanceController {
    private final GuidanceService guidanceService;

    public GuidanceController(GuidanceService guidanceService) {
        this.guidanceService = guidanceService;
    }

    @PostMapping
    public ResponseEntity<GuidanceResponse> create(@RequestBody CreateGuidanceRequest request) {
        return ResponseEntity.ok(guidanceService.create(request));
    }

    @GetMapping("/user/{email}")
    public ResponseEntity<UserGuidanceResponse> getStudentGuidances(@PathVariable String email){
        return ResponseEntity.ok(guidanceService.getUserGuidance(email));
    }
}
