package com.nullsoft.kocluk.dto.response;

public record StudentResponse (
        String id,
        String firstName,
        String lastName,
        String email,
        String phoneNumber
) {
}
