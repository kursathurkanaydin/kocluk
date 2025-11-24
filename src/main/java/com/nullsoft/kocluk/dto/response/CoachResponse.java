package com.nullsoft.kocluk.dto.response;

public record CoachResponse (
        String id,
        String firstName,
        String lastName,
        String email,
        String phoneNumber,
        String university,
        String department
) {
}
