package com.sairevanth.online_voting_system.controller;

import com.sairevanth.online_voting_system.entity.User;
import com.sairevanth.online_voting_system.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/auth")
public class AuthController {

    @Autowired
    private UserService userService;

    @PostMapping("/register")
    public User registerUser(@RequestBody User user) {
        return userService.registerUser(user);
    }

    @PostMapping("/login")
    public String login(@RequestBody User user) {

        return userService.login(user.getEmail(), user.getPassword());
    }
}