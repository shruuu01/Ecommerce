package com.portfolio.ecommerce.controller;

import com.portfolio.ecommerce.dto.UserProfileDTO;
import com.portfolio.ecommerce.service.UserService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/users/profile")
public class UserController {

    @Autowired
    private UserService userService;

    @GetMapping
    public ResponseEntity<UserProfileDTO> getUserProfile(Authentication authentication) {
        String email = authentication.getName();
        UserProfileDTO profile = userService.getProfile(email);
        return ResponseEntity.ok(profile);
    }

    @PutMapping
    public ResponseEntity<UserProfileDTO> updateUserProfile(Authentication authentication, @Valid @RequestBody UserProfileDTO profileDTO) {
        String email = authentication.getName();
        UserProfileDTO updatedProfile = userService.updateProfile(email, profileDTO);
        return ResponseEntity.ok(updatedProfile);
    }
}
