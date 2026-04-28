
package com.example.app.controller;

import com.example.app.entity.Answer;
import com.example.app.entity.User;
import com.example.app.repository.AnswerRepository;
import com.example.app.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.*;

@RestController
@RequestMapping("/api/admin")
@CrossOrigin(origins = "*")
public class AdminController {

    @Autowired
    private UserRepository userRepo;

    @Autowired
    private AnswerRepository answerRepo;

    // GET all users
    @GetMapping("/users")
    public List<Map<String, Object>> getAllUsers() {
        List<User> users = userRepo.findAll();
        List<Map<String, Object>> result = new ArrayList<>();
        for (User u : users) {
            Map<String, Object> m = new HashMap<>();
            m.put("id", u.getId());
            m.put("email", u.getEmail());
            m.put("hasAnswers", u.getAnswers() != null && !u.getAnswers().isEmpty());
            result.add(m);
        }
        return result;
    }

    // DELETE a user
    @DeleteMapping("/users/{id}")
    public ResponseEntity<?> deleteUser(@PathVariable Long id) {
        if (!userRepo.existsById(id)) {
            return ResponseEntity.status(404).body("User not found");
        }
        userRepo.deleteById(id);
        return ResponseEntity.ok("Deleted");
    }

    // GET all matched pairs (runs matching for every user)
    @GetMapping("/matches")
    public List<Map<String, Object>> getAllMatches() {
        List<User> users = userRepo.findAll();
        List<Map<String, Object>> result = new ArrayList<>();
        Set<String> seen = new HashSet<>();

        for (User u1 : users) {
            List<Answer> a1 = answerRepo.findByUserEmail(u1.getEmail());
            if (a1.isEmpty()) continue;

            for (User u2 : users) {
                if (u1.getId().equals(u2.getId())) continue;
                String key = Math.min(u1.getId(), u2.getId()) + "-" + Math.max(u1.getId(), u2.getId());
                if (seen.contains(key)) continue;
                seen.add(key);

                List<Answer> a2 = answerRepo.findByUserEmail(u2.getEmail());
                if (a2.isEmpty()) continue;

                int total = 0, count = 0;
                for (Answer ans1 : a1) {
                    for (Answer ans2 : a2) {
                        if (ans1.getKeyName().equals(ans2.getKeyName())) {
                            total += (10 - Math.abs(ans1.getValue() - ans2.getValue()));
                            count++;
                        }
                    }
                }

                int score = count > 0 ? (total * 100) / (count * 10) : 0;
                Map<String, Object> m = new HashMap<>();
                m.put("user1", u1.getEmail());
                m.put("user2", u2.getEmail());
                m.put("score", score);
                result.add(m);
            }
        }

        result.sort((a, b) -> (int) b.get("score") - (int) a.get("score"));
        return result;
    }

    // POST re-run matching (just returns fresh matches — no DB change needed since matching is computed live)
    @PostMapping("/rematch")
    public ResponseEntity<?> rematch() {
        // Matching is computed on the fly, so this just confirms success
        return ResponseEntity.ok("Matching re-run successfully");
    }

    // GET stats summary
    @GetMapping("/stats")
    public Map<String, Object> getStats() {
        long totalUsers = userRepo.count();
        long usersWithAnswers = userRepo.findAll().stream()
                .filter(u -> u.getAnswers() != null && !u.getAnswers().isEmpty())
                .count();
        Map<String, Object> stats = new HashMap<>();
        stats.put("totalUsers", totalUsers);
        stats.put("usersWithAnswers", usersWithAnswers);
        stats.put("usersWithoutAnswers", totalUsers - usersWithAnswers);
        return stats;
    }
}