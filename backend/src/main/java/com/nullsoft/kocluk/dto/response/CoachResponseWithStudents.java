package com.nullsoft.kocluk.dto.response;

import java.util.List;

public record CoachResponseWithStudents (
        CoachResponse coach,
        List<CoachStudentResponse> students
){
}
