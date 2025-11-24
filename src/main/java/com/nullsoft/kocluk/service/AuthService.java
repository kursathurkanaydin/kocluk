package com.nullsoft.kocluk.service;


import com.nullsoft.kocluk.dto.request.auth.CreateUserRequest;
import com.nullsoft.kocluk.dto.request.auth.LoginRequest;
import com.nullsoft.kocluk.dto.request.coach.CreateCoachRequest;
import com.nullsoft.kocluk.dto.request.student.CreateStudentRequest;
import com.nullsoft.kocluk.dto.response.AuthResponse;
import com.nullsoft.kocluk.dto.response.CoachResponse;
import com.nullsoft.kocluk.dto.response.StudentResponse;
import com.nullsoft.kocluk.repository.StudentRepository;
import com.nullsoft.kocluk.repository.UserRepository;
import org.springframework.stereotype.Service;

@Service
public class AuthService {
    private final UserRepository userRepository;

    public AuthService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    public boolean isEmailTaken(String email) {
        return userRepository.existsByEmail(email);
    }

    public boolean isPhoneNumberTaken(String phoneNumber) {
        return userRepository.existsByPhoneNumber(phoneNumber);
    }

    public boolean isUsernameTaken(String username){
        return userRepository.existsByUsername(username);    }

    public AuthResponse login(LoginRequest request) {

        return null;
    }

    public AuthResponse register(CreateUserRequest request) {

        return null;
    }


}
