package com.nullsoft.kocluk.dto.response;

import java.time.LocalDateTime;

public record CoachStudentResponse (
        String fullName,
        String email,
        LocalDateTime guidanceStartDate
){
}
