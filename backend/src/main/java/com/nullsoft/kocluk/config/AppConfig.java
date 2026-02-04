package com.nullsoft.kocluk.config;

import com.nullsoft.kocluk.entity.BaseUser;
import com.nullsoft.kocluk.entity.DefaultUser;
import com.nullsoft.kocluk.entity.Role;
import com.nullsoft.kocluk.repository.UserRepository;
import com.nullsoft.kocluk.security.CustomUserDetailsService;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;

@Configuration
public class AppConfig {


    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }

    @Bean
    public BaseUser addAdminUser(UserRepository userRepository, PasswordEncoder passwordEncoder) {
        if (userRepository.findBaseUserByEmail("admin@gmail.com").isEmpty()) {
            BaseUser admin = new DefaultUser(
                    "Admin",
                    "User",
                    "admin@gmail.com",
                    "5000000000",
                    passwordEncoder.encode("youradminpassword"),
                    Role.ADMIN
            );
            return userRepository.save(admin);
        }
        else {
            return userRepository.findBaseUserByEmail("admin@gmail.com").get();
        }
    }

}
