package com.nullsoft.kocluk.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "tests")
public class TestRecord {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private String id;

    @Column(name = "test_name")
    private String testName;

    @Column(name = "correct_answers")
    private short correctAnswers;

    @Column(name = "incorrect_answers")
    private short incorrectAnswers;

    @Column(name = "empty_answers")
    private short emptyAnswers;

    @ManyToOne
    @JoinColumn(name = "guidance_id")
    private Guidance guidance;
}
