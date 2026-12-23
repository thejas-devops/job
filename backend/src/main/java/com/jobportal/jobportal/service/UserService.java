
package com.jobportal.jobportal.service;

import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.security.crypto.password.PasswordEncoder;

import com.jobportal.jobportal.entity.User;
import com.jobportal.jobportal.repository.UserRepository;

@Service
public class UserService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    public User registerUser(User user) {

        if (userRepository.existsByEmail(user.getEmail())) {
            throw new RuntimeException("Email already registered!");
        }

        user.setPassword(passwordEncoder.encode(user.getPassword()));

        return userRepository.save(user);
    }

    public String loginUser(String email, String password) {

        Optional<User> optionalUser = userRepository.findByEmail(email);

        if (optionalUser.isEmpty()) {
            return "Invalid email or password!";
        }

        User user = optionalUser.get();

        if (passwordEncoder.matches(password, user.getPassword())) {
            return "Login successful!";
        }

        return "Invalid email or password!";
    }

    public User authenticateUser(String email, String password) {

        Optional<User> optionalUser = userRepository.findByEmail(email);

        if (optionalUser.isEmpty()) {
            throw new RuntimeException("Invalid email or password!");
        }

        User user = optionalUser.get();

        if (passwordEncoder.matches(password, user.getPassword())) {
            return user;
        }

        throw new RuntimeException("Invalid email or password!");
    }

    public User getUserById(Long id) {

        return userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found!"));
    }

    public User updateUser(Long id, String fullName, String email) {

        User user = getUserById(id);

        if (fullName == null || fullName.trim().isEmpty()) {
            throw new RuntimeException("Full name cannot be empty!");
        }

        if (email == null || email.trim().isEmpty()) {
            throw new RuntimeException("Email cannot be empty!");
        }

        Optional<User> existingUser = userRepository.findByEmail(email.trim());

        if (existingUser.isPresent()
                && !existingUser.get().getId().equals(id)) {
            throw new RuntimeException("Email already registered!");
        }

        user.setFullName(fullName.trim());
        user.setEmail(email.trim());

        return userRepository.save(user);
    }
}
