package com.nullsoft.kocluk.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "targets")
public class Target {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private String id;

    @Column(name = "university")
    private String university;

    @Column(name = "department")
    private String department;

    @Column(name = "rank_value")
    private int rank;

    @OneToOne
    @JoinColumn(name = "student_id")
    private Student student;

    public Target() {

    }

    public Target(String university, String department, int rank, Student student) {
        this.university = university;
        this.department = department;
        this.rank = rank;
        this.student = student;
    }

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public String getUniversity() {
        return university;
    }

    public void setUniversity(String university) {
        this.university = university;
    }

    public int getRank() {
        return rank;
    }

    public void setRank(int rank) {
        this.rank = rank;
    }

    public Student getStudent() {
        return student;
    }

    public void setStudent(Student student) {
        this.student = student;
    }

    public String getDepartment() {
        return department;
    }

    public void setDepartment(String department) {
        this.department = department;
    }
}
