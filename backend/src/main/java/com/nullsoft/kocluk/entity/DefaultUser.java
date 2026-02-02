package com.nullsoft.kocluk.entity;

import jakarta.persistence.DiscriminatorValue;
import jakarta.persistence.Entity;

@Entity
@DiscriminatorValue("DEFAULT_USER")
public class DefaultUser extends BaseUser{
    public DefaultUser() {
    }

    public DefaultUser(String firstName, String lastName, String email, String phoneNumber, String password, Role role) {
        super(firstName, lastName, email, phoneNumber, password, role);
    }
}
