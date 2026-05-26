package com.sairevanth.online_voting_system.service;

import com.sairevanth.online_voting_system.entity.Candidate;
import com.sairevanth.online_voting_system.entity.User;
import com.sairevanth.online_voting_system.repository.CandidateRepository;
import com.sairevanth.online_voting_system.repository.UserRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CandidateService {

    @Autowired
    private CandidateRepository candidateRepository;

    @Autowired
    private UserRepository userRepository;

    public Candidate addCandidate(Candidate candidate) {
        return candidateRepository.save(candidate);
    }

    public List<Candidate> getAllCandidates() {
        return candidateRepository.findAll();
    }

    public String vote(Long userId, Long candidateId) {

        User user = userRepository.findById(userId).orElse(null);

        if (user == null) {
            return "User not found";
        }

        if (user.isVoted()) {
            return "You have already voted!";
        }

        Candidate candidate = candidateRepository.findById(candidateId).orElse(null);

        if (candidate == null) {
            return "Candidate not found";
        }

        candidate.setVoteCount(candidate.getVoteCount() + 1);
        candidateRepository.save(candidate);

        user.setVoted(true);
        userRepository.save(user);

        return "Vote casted successfully!";
    }

    public Candidate getWinner() {

        List<Candidate> candidates = candidateRepository.findAll();

        Candidate winner = candidates.get(0);

        for (Candidate candidate : candidates) {

            if (candidate.getVoteCount() > winner.getVoteCount()) {
                winner = candidate;
            }
        }

        return winner;
    }
}