package com.example.packetloss.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.packetloss.modal.User;

public interface UserRepository extends JpaRepository<User, Long> {
    Optional<User> findByUsername(String username);
}
