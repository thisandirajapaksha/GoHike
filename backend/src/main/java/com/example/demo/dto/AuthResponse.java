package com.example.demo.dto;

public record AuthResponse(

        String name,
        String email,
        String token

) {}