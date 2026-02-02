package com.nullsoft.kocluk.entity;

import jakarta.persistence.*;

import java.util.ArrayList;
import java.util.List;

@Entity
@DiscriminatorValue("COACH")
public class Coach extends BaseUser {

    @Column(name = "price")
    private double price;

    @Column(name = "rate")
    private double rate;

    @Column(name = "biography")
    private String biography;

    @Column(name = "university")
    private String university;

    @Column(name = "department")
    private String department;

    @OneToMany(mappedBy = "coach", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<Comment> comments = new ArrayList<>();

    @OneToMany(mappedBy = "coach", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<Guidance> guidances = new ArrayList<>();

    @OneToMany(mappedBy = "coach")
    private List<Student> students = new ArrayList<>();

    @Column(name = "is_available")
    private boolean isAvailable;

    public Coach() {
    }

    public Coach(String firstName, String lastName, String email,
                 String phoneNumber, String password, Role role, String university, String department) {
        super(firstName, lastName, email, phoneNumber, password, role);
        this.university = university;
        this.department = department;
        this.price = 500.0; // Default price
        this.rate = 0.0;    // Default rate
        this.isAvailable = false; // Default availability
    }

    public double getPrice() {
        return price;
    }

    public void setPrice(double price) {
        this.price = price;
    }

    public double getRate() {
        return rate;
    }

    public void setRate(double rate) {
        this.rate = rate;
    }

    public String getUniversity() {
        return university;
    }

    public void setUniversity(String university) {
        this.university = university;
    }

    public String getDepartment() {
        return department;
    }

    public void setDepartment(String department) {
        this.department = department;
    }

    public List<Comment> getComments() {
        return comments;
    }

    public void setComments(List<Comment> comments) {
        this.comments = comments;
    }

    public String getBiography() {
        return biography;
    }

    public void setBiography(String biography) {
        this.biography = biography;
    }

    public List<Guidance> getGuidances() {
        return guidances;
    }

    public void setGuidances(List<Guidance> guidances) {
        this.guidances = guidances;
    }

    public boolean isAvailable() {
        return isAvailable;
    }

    public void setAvailable(boolean available) {
        isAvailable = available;
    }

    public List<Student> getStudents() {
        return students;
    }

    public void setStudents(List<Student> students) {
        this.students = students;
    }
}
