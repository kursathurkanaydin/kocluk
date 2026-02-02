package com.nullsoft.kocluk.entity;

import jakarta.persistence.*;

import java.util.ArrayList;
import java.util.List;

@Entity
@DiscriminatorValue("STUDENT")
public class Student extends BaseUser{

    @Column(name = "description")
    private String description;

    @OneToMany(mappedBy = "student", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<TodoList> todoLists = new ArrayList<>();

    @ManyToOne
    @JoinColumn(name = "coach_id", referencedColumnName = "id")
    private Coach coach;

    @OneToOne(mappedBy = "student", cascade = CascadeType.ALL, orphanRemoval = true)
    private Target target;

    @OneToMany(mappedBy = "student", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<Guidance> guidances = new ArrayList<>();

    @ManyToMany
    @JoinTable(joinColumns = @JoinColumn(name = "student_id", referencedColumnName = "id"),
    inverseJoinColumns = @JoinColumn(name = "parent_id", referencedColumnName = "id"))
    private List<Parent> parents = new ArrayList<>();

    public Student() {}

    public Student(String firstName, String lastName, String email, String phoneNumber,
                   String password, Role role,
                   String description, List<TodoList> todoLists, Target target, List<Guidance> guidances,
                   List<Parent> parents) {
        super(firstName, lastName, email, phoneNumber, password, role);
        this.description = description;
        this.todoLists = todoLists;
        this.target = target;
        this.guidances = guidances;
        this.parents = parents;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public List<TodoList> getTodoLists() {
        return todoLists;
    }

    public void setTodoLists(List<TodoList> todoLists) {
        this.todoLists = todoLists;
    }

    public Target getTarget() {
        return target;
    }

    public void setTarget(Target target) {
        this.target = target;
    }

    public List<Guidance> getGuidances() {
        return guidances;
    }

    public void setGuidances(List<Guidance> guidances) {
        this.guidances = guidances;
    }

    public List<Parent> getParents() {
        return parents;
    }

    public void setParents(List<Parent> parents) {
        this.parents = parents;
    }

    public Coach getCoach() {
        return coach;
    }

    public void setCoach(Coach coach) {
        this.coach = coach;
    }
}
