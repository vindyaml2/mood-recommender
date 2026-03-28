package com.moodbuddy.mood_recommender.controller;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.moodbuddy.mood_recommender.model.Mood;
import com.moodbuddy.mood_recommender.service.MoodService;

@RestController
@RequestMapping("/api/mood")
@CrossOrigin(origins = "*")
public class MoodController {

    private final MoodService moodService;

    public MoodController(MoodService moodService) {
        this.moodService = moodService;
    }

    @GetMapping("/{moodName}")
    public Mood getMood(@PathVariable String moodName) {
        return moodService.getMoodData(moodName);
    }

    @PostMapping
    public Mood saveMood(@RequestBody Mood mood) {
        return moodService.saveMood(mood);
    }
}