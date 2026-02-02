package com.nullsoft.kocluk.exception;

public class ToDoListNotFoundException extends RuntimeException {
    public ToDoListNotFoundException(String message) {
        super(message);
    }
}
