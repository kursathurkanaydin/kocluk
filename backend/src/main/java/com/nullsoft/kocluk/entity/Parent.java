package com.nullsoft.kocluk.entity;

import jakarta.persistence.*;

import java.util.ArrayList;
import java.util.List;

@Entity
@DiscriminatorValue("PARENT")
public class Parent extends BaseUser{

    @ManyToMany(mappedBy = "parents")
    private List<Student> students = new ArrayList<>();

    public Parent() {}

    public Parent(String firstName, String lastName, String email, String phoneNumber,
                  String password, Role role, List<Student> students) {
        super(firstName, lastName, email, phoneNumber, password, role);
        this.students = students;
    }

    public List<Student> getStudents() {
        return students;
    }

    public void setStudents(List<Student> students) {
        this.students = students;
    }
}
