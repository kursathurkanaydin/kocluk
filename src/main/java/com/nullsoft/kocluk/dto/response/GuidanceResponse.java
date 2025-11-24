package com.nullsoft.kocluk.dto.response;

import java.time.LocalDate;

public record GuidanceResponse (
        String id,
        String studentEmail,
        String coachEmail,
        double price,
        LocalDate createdAt
){
}
