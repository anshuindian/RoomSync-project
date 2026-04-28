package com.example.app.controller;

import org.springframework.web.bind.annotation.*;

@RestController
@CrossOrigin(origins = "*")
public class TestController {

    @GetMapping("/")
    public String home() {
        return "Backend Connected 🚀";
    }
}
