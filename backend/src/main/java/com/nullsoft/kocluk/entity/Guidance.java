package com.nullsoft.kocluk.entity;

import jakarta.persistence.*;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "guidance")
public class Guidance {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private String id;

    @ManyToOne
    @JoinColumn(name = "mentor_id")
    private Coach coach;

    @ManyToOne
    @JoinColumn(name = "mentee_id")
    private Student student;

    @Column(name = "start_date")
    private LocalDate startDate;

    @Column(name = "end_date")
    private LocalDate endDate;

    @Column(name = "active")
    private boolean active;

    @OneToMany(mappedBy = "guidance", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<TestRecord> testRecords = new ArrayList<>();

    @Enumerated(EnumType.STRING)
    @Column(name = "status")
    private GuidanceStatus status;

    @Column(name = "price")
    private double price;
    //enum koy


    @PrePersist
    protected void onCreate() {
        startDate = LocalDate.now();
    }



    public Guidance() { }

    public Guidance(Coach mentor, Student student, LocalDate startDate,
                    LocalDate endDate, boolean active, List<TestRecord> testRecords, GuidanceStatus status, double price) {
        this.coach = mentor;
        this.student = student;
        this.startDate = startDate;
        this.endDate = endDate;
        this.active = active;
        this.testRecords = testRecords;
        this.status = status;
        this.price = price;
    }

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public Coach getCoach() {
        return coach;
    }

    public void setCoach(Coach coach) {
        this.coach = coach;
    }

    public Student getStudent() {
        return student;
    }

    public void setStudent(Student student) {
        this.student = student;
    }

    public LocalDate getStartDate() {
        return startDate;
    }

    public void setStartDate(LocalDate startDate) {
        this.startDate = startDate;
    }

    public LocalDate getEndDate() {
        return endDate;
    }

    public void setEndDate(LocalDate endDate) {
        this.endDate = endDate;
    }

    public boolean isActive() {
        return active;
    }

    public void setActive(boolean active) {
        this.active = active;
    }

    public List<TestRecord> getTestRecords() {
        return testRecords;
    }

    public void setTestRecords(List<TestRecord> testRecords) {
        this.testRecords = testRecords;
    }


    public GuidanceStatus getStatus() {
        return status;
    }

    public void setStatus(GuidanceStatus status) {
        this.status = status;
    }

    public double getPrice() {
        return price;
    }

    public void setPrice(double price) {
        this.price = price;
    }
}
