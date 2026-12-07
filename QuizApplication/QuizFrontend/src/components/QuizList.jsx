import { useEffect, useState } from "react";
import { getAllQuizzes, deleteQuiz } from "../services/QuizService";

import UpdateQuiz from "./UpdateQuiz";

function QuizList() {
  const [quizzes, setQuizzes] = useState([]);

  const [selectedQuiz, setSelectedQuiz] = useState(null);

  useEffect(() => {
    loadQuizzes();
  }, []);

  const loadQuizzes = async () => {
    try {
      const response = await getAllQuizzes();

      setQuizzes(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete?");

    if (!confirmDelete) {
      return;
    }

    try {
      await deleteQuiz(id);

      alert("Quiz deleted successfully");

      loadQuizzes();
    } catch (error) {
      console.error(error);
    }
  };

  const handleUpdate = (quiz) => {
    setSelectedQuiz(quiz);
  };

  const handleUpdated = () => {
    setSelectedQuiz(null);

    loadQuizzes();
  };

  return (
    <div>
      <h2>All Quizzes</h2>

      {quizzes.map((quiz) => (
        <div key={quiz.id}>
          <h3>{quiz.question}</h3>

          <p>A. {quiz.optionA}</p>
          <p>B. {quiz.optionB}</p>
          <p>C. {quiz.optionC}</p>
          <p>D. {quiz.optionD}</p>

          {/* <p>Answer: {quiz.answer}</p> */}

          <button onClick={() => handleUpdate(quiz)}>Update</button>

          <button onClick={() => handleDelete(quiz.id)}>Delete</button>

          <hr />
        </div>
      ))}

      {selectedQuiz && (
        <UpdateQuiz quiz={selectedQuiz} onUpdated={handleUpdated} />
      )}
    </div>
  );
}

export default QuizList;
