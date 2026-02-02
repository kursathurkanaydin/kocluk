package com.nullsoft.kocluk.controller;

import com.nullsoft.kocluk.dto.request.target.CreateTargetRequest;
import com.nullsoft.kocluk.dto.request.target.UpdateTargetRequest;
import com.nullsoft.kocluk.dto.response.TargetResponse;
import com.nullsoft.kocluk.service.TargetService;
import jakarta.validation.Valid;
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

    @PostMapping("/create")
    public ResponseEntity<TargetResponse> createTarget(@Valid @RequestBody CreateTargetRequest request,
                                                       Principal principal
                                                       ) {
        String currentUser = principal.getName();
        return ResponseEntity.ok(targetService.create(request, currentUser));
    }

    @PostMapping("/update/{id}")
    public ResponseEntity<TargetResponse> updateTarget(@Valid @RequestBody UpdateTargetRequest request, @PathVariable String id) {
        return ResponseEntity.ok(targetService.update(request, id));
    }
}
