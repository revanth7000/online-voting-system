package com.sairevanth.online_voting_system.repository;

import com.sairevanth.online_voting_system.entity.Candidate;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CandidateRepository extends JpaRepository<Candidate, Long> {

}