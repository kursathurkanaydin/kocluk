package com.nullsoft.kocluk.service;

import com.nullsoft.kocluk.dto.mapper.BaseUserMapper;
import com.nullsoft.kocluk.dto.response.BaseUserResponse;
import com.nullsoft.kocluk.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class UserService {
    private final UserRepository userRepository;
    private final BaseUserMapper baseUserMapper;

    public UserService(UserRepository userRepository, BaseUserMapper baseUserMapper) {
        this.userRepository = userRepository;
        this.baseUserMapper = baseUserMapper;
    }

    public void deleteUser(String userId) {
        userRepository.deleteById(userId);
    }

    public List<BaseUserResponse> getAllUsers() {
        return userRepository.findAll().stream().map(baseUserMapper::toDto).toList();
    }

    public BaseUserResponse getUserByEmail(String email) {
        return userRepository.findBaseUserByEmail(email)
                .map(baseUserMapper::toDto)
                .orElse(null);
    }


    public Long getUserCount() {
        return userRepository.count();
    }

    public List<BaseUserResponse> getLastRegisteredUsers(int limit) {
        return userRepository.findAllByOrderByCreatedDateDesc(limit).stream()
                .map(baseUserMapper::toDto)
                .toList();
    }
}
