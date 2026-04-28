package com.example.app.controller;

import com.example.app.entity.Answer;
import com.example.app.entity.User;
import com.example.app.repository.AnswerRepository;
import com.example.app.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;

import java.util.*;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "*")
public class AuthController {

    @Autowired
    private UserRepository userRepo;

    @Autowired
    private AnswerRepository answerRepo;

    // SIGNUP
    @PostMapping("/signup")
    public ResponseEntity<?> signup(@RequestBody User user) {

        User existing = userRepo.findByEmail(user.getEmail());

        if (existing != null) {
            return ResponseEntity.status(400).body("User exists");
        }

        userRepo.save(user);
        return ResponseEntity.ok(user); // ✅ return user (important)
    }

    // LOGIN
    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody User user) {

        User u = userRepo.findByEmail(user.getEmail());

        if (u != null && u.getPassword().equals(user.getPassword())) {
            return ResponseEntity.ok(u); // ✅ always JSON
        }

        return ResponseEntity.status(401).body("Invalid credentials");
    }

    // SAVE ANSWERS
    @PostMapping("/answers")
    public ResponseEntity<?> saveAnswers(@RequestBody List<Answer> answers) {

        for (Answer a : answers) {
            if (a.getUser() == null) {
                return ResponseEntity.status(400).body("User missing in answer");
            }
        }

        answerRepo.saveAll(answers);
        return ResponseEntity.ok("Saved");
    }

    // GET MATCHES
    @GetMapping("/matches/{email}")
    public List<Map<String, Object>> getMatches(@PathVariable String email) {

        List<Answer> current = answerRepo.findByUserEmail(email);
        List<User> users = userRepo.findAll();

        List<Map<String, Object>> result = new ArrayList<>();

        for (User u : users) {

            if (u.getEmail().trim().equalsIgnoreCase(email.trim())) continue;

            List<Answer> other = answerRepo.findByUserEmail(u.getEmail());

            int total = 0;
            int count = 0;

            for (Answer a1 : current) {
                for (Answer a2 : other) {

                    if (a1.getKeyName().equals(a2.getKeyName())) {
                        int diff = Math.abs(a1.getValue() - a2.getValue());
                        total += (10 - diff);
                        count++;
                    }
                }
            }

            int match = count > 0 ? (total * 100) / (count * 10) : 0;

            Map<String, Object> m = new HashMap<>();
            m.put("email", u.getEmail());
            m.put("match", match);

            result.add(m);
        }

        result.sort((a, b) -> (int) b.get("match") - (int) a.get("match"));

        return result;
    }
}