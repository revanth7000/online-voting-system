package com.sairevanth.online_voting_system.controller;

import com.sairevanth.online_voting_system.entity.Candidate;
import com.sairevanth.online_voting_system.service.CandidateService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/candidates")
public class CandidateController {

    @Autowired
    private CandidateService candidateService;

    @PostMapping("/add")
    public Candidate addCandidate(@RequestBody Candidate candidate) {
        return candidateService.addCandidate(candidate);
    }

    @GetMapping
    public List<Candidate> getAllCandidates() {
        return candidateService.getAllCandidates();
    }

    @PostMapping("/vote")
    public String vote(@RequestParam Long userId,
                       @RequestParam Long candidateId) {

        return candidateService.vote(userId, candidateId);
    }

    @GetMapping("/winner")
    public Candidate getWinner() {

        return candidateService.getWinner();
    }
}