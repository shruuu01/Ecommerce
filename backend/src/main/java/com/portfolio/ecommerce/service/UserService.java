package com.portfolio.ecommerce.service;

import com.portfolio.ecommerce.dto.RegisterRequest;
import com.portfolio.ecommerce.dto.UserProfileDTO;
import com.portfolio.ecommerce.model.User;

public interface UserService {
    User registerUser(RegisterRequest signUpRequest);
    UserProfileDTO getProfile(String email);
    UserProfileDTO updateProfile(String email, UserProfileDTO profileDTO);
    User getUserByEmail(String email);
}
