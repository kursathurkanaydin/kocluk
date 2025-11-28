package com.nullsoft.kocluk.dto.request.coach;

public record UpdateCoachRequest(
        String firstName,
        String lastName,
        String email,
        String phoneNumber,
        String university,
        String department,
        double price,
        double rate,
        String biography

) {
}
