package com.example.quizApplication.services;

import com.example.quizApplication.models.Quiz;
import com.example.quizApplication.repositories.QuizRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class QuizService {

    private final QuizRepository quizRepository;

    public QuizService(QuizRepository quizRepository) {
        this.quizRepository = quizRepository;
    }

    public Quiz addQuiz(Quiz quiz) {
        return quizRepository.save(quiz);
    }

    public List<Quiz> getAllQuizzes() {
        return quizRepository.findAll();


    }



    public Quiz getQuizById(Long id) {

//        try {
//            Optional<Quiz> optionalQuiz = quizRepository.findById(id);
//
//             if (optionalQuiz.isPresent()) {
//        return optionalQuiz.get();
//    }
//
//        } catch (Exception e) {
//
//            throw new RuntimeException("Quiz not found with id: " + id);
//        }
        return quizRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Quiz not found with id: " + id)
                );
    }

    public Quiz updateQuiz(Long id, Quiz updatedQuiz) {

        Quiz existingQuiz = getQuizById(id);

        existingQuiz.setQuestion(updatedQuiz.getQuestion());
        existingQuiz.setOptionA(updatedQuiz.getOptionA());
        existingQuiz.setOptionB(updatedQuiz.getOptionB());
        existingQuiz.setOptionC(updatedQuiz.getOptionC());
        existingQuiz.setOptionD(updatedQuiz.getOptionD());
        existingQuiz.setAnswer(updatedQuiz.getAnswer());

        return quizRepository.save(existingQuiz);
    }

    public void deleteQuiz(Long id) {

        if (!quizRepository.existsById(id)) {
            throw new RuntimeException("Quiz not found");
        }

        quizRepository.deleteById(id);
    }
}
