package com.example.packetloss.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.example.packetloss.config.JwtUtil;
import com.example.packetloss.dto.LoginRequest;
import com.example.packetloss.dto.LoginResponse;
import com.example.packetloss.dto.RegisterRequest;
import com.example.packetloss.modal.User;
import com.example.packetloss.repository.UserRepository;

import org.springframework.security.crypto.password.PasswordEncoder;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:3000") // React app
public class AuthController {

    private final UserRepository userRepo;
    private final PasswordEncoder encoder;
    private final JwtUtil jwtUtil;

    @Autowired
    public AuthController(UserRepository userRepo,
                          PasswordEncoder encoder,
                          JwtUtil jwtUtil) {
        this.userRepo = userRepo;
        this.encoder = encoder;
        this.jwtUtil = jwtUtil;
    }

    // ---------- LOGIN ----------
    @PostMapping("/login")
    public ResponseEntity<LoginResponse> login(@RequestBody LoginRequest req) {

        User user = userRepo.findByUsername(req.getUsername())
                .orElseThrow(() -> new RuntimeException("User not found"));

        if (!encoder.matches(req.getPassword(), user.getPassword())) {
            throw new RuntimeException("Invalid credentials");
        }

        LoginResponse res = new LoginResponse();
        res.setToken(jwtUtil.generateToken(user.getUsername(), user.getRole()));
        res.setRole(user.getRole());

        return ResponseEntity.ok(res);
    }

    // ---------- REGISTER ----------
    @PostMapping("/register")
    public ResponseEntity<LoginResponse> register(@RequestBody RegisterRequest req) {

        if (userRepo.findByUsername(req.getUsername()).isPresent()) {
            throw new RuntimeException("Username already exists");
        }

        User user = new User();
        user.setUsername(req.getUsername());
        user.setPassword(encoder.encode(req.getPassword()));
        user.setRole("ROLE_USER");

        userRepo.save(user);

        LoginResponse res = new LoginResponse();
        res.setToken(jwtUtil.generateToken(user.getUsername(), user.getRole()));
        res.setRole(user.getRole());

        return ResponseEntity.status(HttpStatus.CREATED).body(res);
    }
}
