package com.moodbuddy.mood_recommender.service;

import org.springframework.stereotype.Service;

import com.moodbuddy.mood_recommender.model.Mood;
import com.moodbuddy.mood_recommender.repository.MoodRepository;

@Service
public class MoodService {

    private final MoodRepository moodRepository;

    public MoodService(MoodRepository moodRepository) {
        this.moodRepository = moodRepository;
    }

    public Mood getMoodData(String moodName) {
        return moodRepository.findByMoodName(moodName)
                .orElseThrow(() -> new RuntimeException("Mood not found"));
    }

    public Mood saveMood(Mood mood) {
        return moodRepository.save(mood);
    }
}