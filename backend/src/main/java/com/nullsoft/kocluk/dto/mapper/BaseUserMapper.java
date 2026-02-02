package com.nullsoft.kocluk.dto.mapper;

import com.nullsoft.kocluk.dto.request.auth.CreateUserRequest;
import com.nullsoft.kocluk.dto.response.BaseUserResponse;
import com.nullsoft.kocluk.entity.*;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.time.LocalDateTime;

@Component
public class BaseUserMapper {
    private final PasswordEncoder passwordEncoder;

    public BaseUserMapper(PasswordEncoder passwordEncoder) {
        this.passwordEncoder = passwordEncoder;
    }

    public BaseUser toBaseUser(CreateUserRequest request) {
        BaseUser user;
        if (request.role() == Role.STUDENT) {
            user = new Student();
            user.setEmail(request.email());
            user.setUsername(request.username());
            user.setPhoneNumber(request.phoneNumber());
            user.setFirstName(request.firstName());
            user.setLastName(request.lastName());
            user.setPassword(passwordEncoder.encode(request.password()));
            user.setRole(request.role());
            ((Student) user).setTarget(null);
            return user;
        }
        else if (request.role() == Role.COACH) {
            user = new Coach();
            user.setEmail(request.email());
            user.setUsername(request.username());
            user.setPhoneNumber(request.phoneNumber());
            user.setFirstName(request.firstName());
            user.setLastName(request.lastName());
            user.setPassword(passwordEncoder.encode(request.password()));
            user.setRole(request.role());
            ((Coach) user).setAvailable(true);
            return user;
        }
        else if (request.role() == Role.ADMIN) {
            user = new DefaultUser();
            user.setEmail(request.email());
            user.setUsername(request.username());
            user.setPhoneNumber(request.phoneNumber());
            user.setFirstName(request.firstName());
            user.setLastName(request.lastName());
            user.setPassword(passwordEncoder.encode(request.password()));
            user.setRole(request.role());
            return user;
        }
        else {
            return null;
        }

    }

    public BaseUserResponse toDto(BaseUser user) {
        return new BaseUserResponse(
                user.getId(),
                user.getFirstName(),
                user.getLastName(),
                user.getEmail(),
                user.getPhoneNumber(),
                user.getUsername(),
                user.getRole().name()
        );
    }
}
