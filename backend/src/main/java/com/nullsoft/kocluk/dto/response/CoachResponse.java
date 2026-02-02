package com.nullsoft.kocluk.dto.response;

import java.util.List;

public record CoachResponse (
        String id,
        String firstName,
        String lastName,
        double rate,
        double price,
        boolean isAvailable,
        String email,
        String phoneNumber,
        String university,
        String department,
        String biography,
        List<CoachStudentResponse> students
) {
}
