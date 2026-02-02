package com.nullsoft.kocluk.repository;

import com.nullsoft.kocluk.entity.BaseUser;
import org.springframework.data.jpa.repository.JpaRepository;

import javax.swing.text.html.Option;
import java.util.Collection;
import java.util.List;
import java.util.Optional;

public interface UserRepository extends JpaRepository<BaseUser, String> {
    Optional<BaseUser> findBaseUserByUsername(String username);
    Optional<BaseUser> findBaseUserByEmail(String email);
    Optional<BaseUser> findBaseUserByPhoneNumber(String telephoneNumber);

    boolean existsByEmail(String email);

    boolean existsByPhoneNumber(String phoneNumber);

    boolean existsByUsername(String username);

    Collection<BaseUser> findAllByOrderByCreatedDateDesc(int limit);
}
