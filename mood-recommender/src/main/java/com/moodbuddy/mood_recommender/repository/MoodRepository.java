package com.moodbuddy.mood_recommender.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.moodbuddy.mood_recommender.model.Mood;

public interface MoodRepository extends JpaRepository<Mood, Long> {

    Optional<Mood> findByMoodName(String moodName);
}