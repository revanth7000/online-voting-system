package com.sairevanth.online_voting_system.service;

import com.sairevanth.online_voting_system.entity.User;
import com.sairevanth.online_voting_system.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class UserService {

    @Autowired
    private UserRepository userRepository;

    public User registerUser(User user) {
        return userRepository.save(user);
    }

    public String login(String email, String password) {

        User user = userRepository.findByEmail(email).orElse(null);

        if(user == null) {
            return "User not found";
        }

        if(!user.getPassword().equals(password)) {
            return "Invalid Password";
        }

        return "Login Successful";
    }
}