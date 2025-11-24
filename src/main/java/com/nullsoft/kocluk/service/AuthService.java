package com.nullsoft.kocluk.service;


import com.nullsoft.kocluk.dto.mapper.BaseUserMapper;
import com.nullsoft.kocluk.dto.request.auth.CreateUserRequest;
import com.nullsoft.kocluk.dto.request.auth.LoginRequest;
import com.nullsoft.kocluk.dto.response.AuthResponse;
import com.nullsoft.kocluk.dto.response.RegisterResponse;
import com.nullsoft.kocluk.entity.BaseUser;
import com.nullsoft.kocluk.exception.ErrorMessages;
import com.nullsoft.kocluk.exception.UserAlreadyExistsException;
import com.nullsoft.kocluk.repository.UserRepository;
import org.springframework.stereotype.Service;

@Service
public class AuthService {
    private final UserRepository userRepository;
    private final BaseUserMapper baseUserMapper;
    public AuthService(UserRepository userRepository, BaseUserMapper baseUserMapper) {
        this.userRepository = userRepository;
        this.baseUserMapper = baseUserMapper;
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

        return new AuthResponse(
                "token",
                "userId",
                null
        );
    }

    public RegisterResponse register(CreateUserRequest request) {
        if (userRepository.existsByUsername(request.username())) {
            throw new UserAlreadyExistsException(String.format(
                    ErrorMessages.USER_ALREADY_EXISTS_WITH_USERNAME,
                    request.username()
            ));
        }
        else if (isEmailTaken(request.email())) {
            throw new UserAlreadyExistsException(String.format(
                    ErrorMessages.USER_ALREADY_EXISTS_WITH_EMAIL,
                    request.email()
            ));
        } else if (isPhoneNumberTaken(request.phoneNumber())) {
            throw new UserAlreadyExistsException(String.format(
                    ErrorMessages.USER_ALREADY_EXISTS_WITH_PHONE_NUMBER,
                    request.phoneNumber()
            ));
        }
        BaseUser user = baseUserMapper.toBaseUser(request);
        BaseUser dbUser = userRepository.save(user);
        return new RegisterResponse(
                dbUser.getId(),
                dbUser.getEmail(),
                dbUser.getFullName(),
                dbUser.getPhoneNumber(),
                dbUser.getRole().name(),
                dbUser.getUsername(),
                dbUser.getCreatedDate()
        );
    }


}
