package com.moodbuddy.mood_recommender.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.moodbuddy.mood_recommender.model.User;

public interface UserRepository extends JpaRepository<User, Long> {

    User findByUsername(String username);
}