package com.nullsoft.kocluk.admin;

import com.nullsoft.kocluk.dto.request.auth.CreateUserRequest;
import com.nullsoft.kocluk.dto.response.BaseUserResponse;
import com.nullsoft.kocluk.dto.response.RegisterResponse;
import com.nullsoft.kocluk.entity.Role;
import com.nullsoft.kocluk.service.AuthService;
import com.nullsoft.kocluk.service.UserService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/admin/users")
public class AdminUserController {
    private final UserService userService;
    private final AuthService authService;
    public AdminUserController(UserService userService, AuthService authService) {
        this.userService = userService;
        this.authService = authService;
    }

    @GetMapping
    public ResponseEntity<List<BaseUserResponse>> getAllUsers() {
        List<BaseUserResponse> users = userService.getAllUsers();
        if (users.isEmpty()) {
            return ResponseEntity.noContent().build();
        }
        return ResponseEntity.ok(users);
    }

    @GetMapping("/count")
    public ResponseEntity<Long> getUserCount() {
        Long count = userService.getUserCount();
        return ResponseEntity.ok(count);
    }

    @GetMapping("/last-registered-users")
    public ResponseEntity<List<BaseUserResponse>> getLastRegisteredUsers(@RequestParam int limit) {
        List<BaseUserResponse> users = userService.getLastRegisteredUsers(limit);
        if (users.isEmpty()) {
            return ResponseEntity.noContent().build();
        }
        return ResponseEntity.ok(users);
    }

    @GetMapping("/by-email")
    public ResponseEntity<BaseUserResponse> getUserByEmail(@RequestParam String email) {
        BaseUserResponse user = userService.getUserByEmail(email);
        if (user == null) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(user);
    }

    @DeleteMapping("/delete")
    public ResponseEntity<Void> deleteUser(@RequestParam String userId) {
        userService.deleteUser(userId);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/health")
    public ResponseEntity<String> healthCheck() {
        return ResponseEntity.ok("AdminUserController is up and running!");
    }

    @PostMapping("/create-admin")
    public ResponseEntity<RegisterResponse> createAdmin(@RequestBody CreateUserRequest request) {
        System.out.println(request.email());
        RegisterResponse response = authService.register(new CreateUserRequest(
                request.firstName(),
                request.lastName(),
                request.email(),
                request.username(),
                request.phoneNumber(),
                request.password(),
                Role.ADMIN
        ));
        return ResponseEntity.ok(response);
    }
}
