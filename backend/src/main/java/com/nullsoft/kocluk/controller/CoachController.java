package com.nullsoft.kocluk.controller;

import com.nullsoft.kocluk.dto.request.coach.UpdateCoachRequest;
import com.nullsoft.kocluk.dto.response.CoachResponse;
import com.nullsoft.kocluk.service.CoachService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.web.bind.annotation.*;

import java.security.Principal;
import java.util.List;

@RestController
@RequestMapping("/api/v1/coach")
public class CoachController {

    private final CoachService coachService;

    public CoachController(CoachService coachService) {
        this.coachService = coachService;
    }

    @GetMapping
    public ResponseEntity<List<CoachResponse>> getAllCoaches() {
        return ResponseEntity.ok(coachService.getAll());
    }

    @GetMapping(params = "email")
    public ResponseEntity<CoachResponse> getCoach(@RequestParam String email) {
        return ResponseEntity.ok(coachService.getByEmail(email));
    }

    @GetMapping("/me")
    @PreAuthorize("hasAuthority('COACH')")
    public ResponseEntity<CoachResponse> getProfile(Principal principal) {
        String currentUser = principal.getName();
        return ResponseEntity.ok(coachService.getByEmail(currentUser));
    }

    @GetMapping("/search")
    public ResponseEntity<List<CoachResponse>> searchCoaches(
            @RequestParam(required = false) String department,
            @RequestParam(required = false) String university,
            @RequestParam(required = false) String firstName,
            @RequestParam(required = false) String lastName) {

        return ResponseEntity.ok(coachService.search(department, university, firstName, lastName));
    }


    //old search version
//    @GetMapping("/by-department")
//    public ResponseEntity<List<CoachResponse>> getCoachesByDepartment(
//            @RequestParam String department) {
//        return ResponseEntity.ok(coachService.getByDepartment(department));
//    }
//
//    @GetMapping("/by-university")
//    public ResponseEntity<List<CoachResponse>> getCoachesByUniversity(
//            @RequestParam String university) {
//        return ResponseEntity.ok(coachService.getByUniversity(university));
//    }
//
//    @GetMapping("/by-firstname")
//    public ResponseEntity<List<CoachResponse>> getCoachesByFirstName(
//            @RequestParam String firstName) {
//        return ResponseEntity.ok(coachService.getByFirstName(firstName));
//    }
//
//    @GetMapping("/by-lastname")
//    public ResponseEntity<List<CoachResponse>> getCoachesByLastName(
//            @RequestParam String lastName) {
//        return ResponseEntity.ok(coachService.getByLastName(lastName));
//    }

    @PutMapping("/update")
    @PreAuthorize("hasAuthority('COACH')")
    public ResponseEntity<CoachResponse> updateCoach(
            Principal principal,
            @Valid @RequestBody UpdateCoachRequest updateCoachRequest) {
        String currentUser = principal.getName();
        return ResponseEntity.ok(coachService.update(currentUser, updateCoachRequest));
    }
}
