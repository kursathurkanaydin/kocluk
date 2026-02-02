package com.nullsoft.kocluk.service;


import com.nullsoft.kocluk.dto.mapper.BaseUserMapper;
import com.nullsoft.kocluk.dto.request.auth.CreateUserRequest;
import com.nullsoft.kocluk.dto.request.auth.LoginRequest;
import com.nullsoft.kocluk.dto.response.AuthResponse;
import com.nullsoft.kocluk.dto.response.RegisterResponse;
import com.nullsoft.kocluk.entity.BaseUser;
import com.nullsoft.kocluk.exception.ErrorMessages;
import com.nullsoft.kocluk.exception.PasswordNotMatchingException;
import com.nullsoft.kocluk.exception.UserAlreadyExistsException;
import com.nullsoft.kocluk.exception.UserNotFoundException;
import com.nullsoft.kocluk.repository.UserRepository;
import com.nullsoft.kocluk.security.JwtService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthService {
    private static final Logger logger = LoggerFactory.getLogger(AuthService.class);

    private final UserRepository userRepository;
    private final BaseUserMapper baseUserMapper;
    private final JwtService jwtService;
    private final PasswordEncoder passwordEncoder;
    public AuthService(UserRepository userRepository, BaseUserMapper baseUserMapper, JwtService jwtService, PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.baseUserMapper = baseUserMapper;
        this.jwtService = jwtService;
        this.passwordEncoder = passwordEncoder;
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
        logger.debug("Login attempt for user with email: {}", request.email());

        BaseUser user = userRepository.findBaseUserByEmail(request.email())
                .orElseThrow(() -> {
                    logger.warn("Login failed: User not found with email: {}", request.email());
                    return new UserNotFoundException(
                            String.format(ErrorMessages.USER_NOT_FOUND_WITH_EMAIL, request.email()));
                });

        if (!passwordEncoder.matches(request.password(), user.getPassword())) {
            logger.warn("Login failed: Incorrect password for user with email: {}", request.email());
            throw new PasswordNotMatchingException(
                    String.format(
                            ErrorMessages.PASSWORD_IS_WRONG
                    )
            );
        }

        String jwt = jwtService.generateToken(user.getEmail());
        logger.info("User logged in successfully with email: {}, role: {}", user.getEmail(), user.getRole());

        return new AuthResponse(
                jwt,
                user.getId(),
                jwtService.extractExpiration(jwt),
                user.getRole().name()
        );
    }

    public RegisterResponse register(CreateUserRequest request) {
        logger.debug("Registration attempt for user with email: {}, username: {}", request.email(), request.username());

        if (userRepository.existsByUsername(request.username())) {
            logger.warn("Registration failed: Username already exists: {}", request.username());
            throw new UserAlreadyExistsException(String.format(
                    ErrorMessages.USER_ALREADY_EXISTS_WITH_USERNAME,
                    request.username()
            ));
        }
        else if (isEmailTaken(request.email())) {
            logger.warn("Registration failed: Email already exists: {}", request.email());
            throw new UserAlreadyExistsException(String.format(
                    ErrorMessages.USER_ALREADY_EXISTS_WITH_EMAIL,
                    request.email()
            ));
        } else if (isPhoneNumberTaken(request.phoneNumber())) {
            logger.warn("Registration failed: Phone number already exists: {}", request.phoneNumber());
            throw new UserAlreadyExistsException(String.format(
                    ErrorMessages.USER_ALREADY_EXISTS_WITH_PHONE_NUMBER,
                    request.phoneNumber()
            ));
        }
        BaseUser user = baseUserMapper.toBaseUser(request);
        BaseUser dbUser = userRepository.save(user);
        logger.info("User registered successfully with email: {}, username: {}, role: {}",
                dbUser.getEmail(), dbUser.getUsername(), dbUser.getRole());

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
