package com.nullsoft.kocluk.controller;

import com.nullsoft.kocluk.dto.request.target.CreateTargetRequest;
import com.nullsoft.kocluk.dto.request.target.UpdateTargetRequest;
import com.nullsoft.kocluk.dto.response.TargetResponse;
import com.nullsoft.kocluk.service.TargetService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.security.Principal;

@RestController
@RequestMapping("/api/v1/targets")
public class TargetController {
    private final TargetService targetService;

    public TargetController(TargetService targetService) {
        this.targetService = targetService;
    }

    @PostMapping("/create/{studentId}")
    public ResponseEntity<TargetResponse> createTarget(@RequestBody CreateTargetRequest request,
                                                       Principal principal
                                                       ) {
        String currentUser = principal.getName();
        return ResponseEntity.ok(targetService.create(request, currentUser));
    }

    @PostMapping("/update/{studentId}")
    public ResponseEntity<TargetResponse> updateTarget(@RequestBody UpdateTargetRequest request) {
        return ResponseEntity.ok(targetService.update(request));
    }
}
