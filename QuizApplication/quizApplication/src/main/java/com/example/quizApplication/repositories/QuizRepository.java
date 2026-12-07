package com.example.quizApplication.repositories;

import com.example.quizApplication.models.Quiz;
import org.springframework.data.jpa.repository.JpaRepository;

public interface QuizRepository extends JpaRepository<Quiz, Long> {
}
