import { useState } from "react";
import { addQuiz } from "../services/QuizService";

function AddQuiz() {
  const [quiz, setQuiz] = useState({
    question: "",
    optionA: "",
    optionB: "",
    optionC: "",
    optionD: "",
    answer: "",
  });

  const handleChange = (e) => {
    setQuiz({
      ...quiz,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (
        !quiz.question ||
        !quiz.optionA ||
        !quiz.optionB ||
        !quiz.optionC ||
        !quiz.optionD ||
        !quiz.answer
      ) {
        alert("Please fill in all fields");
        return;
      }
      await addQuiz(quiz);

      alert("Quiz added successfully");

      setQuiz({
        question: "",
        optionA: "",
        optionB: "",
        optionC: "",
        optionD: "",
        answer: "",
      });
    } catch (error) {
      console.error(error);
      alert("Failed to add quiz");
    }
  };

  return (
    <div>
      <h2>Add Quiz</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="question"
          placeholder="Question"
          value={quiz.question}
          onChange={handleChange}
        />

        <input
          type="text"
          name="optionA"
          placeholder="Option A"
          value={quiz.optionA}
          onChange={handleChange}
        />

        <input
          type="text"
          name="optionB"
          placeholder="Option B"
          value={quiz.optionB}
          onChange={handleChange}
        />

        <input
          type="text"
          name="optionC"
          placeholder="Option C"
          value={quiz.optionC}
          onChange={handleChange}
        />

        <input
          type="text"
          name="optionD"
          placeholder="Option D"
          value={quiz.optionD}
          onChange={handleChange}
        />

        <input
          type="text"
          name="answer"
          placeholder="Answer"
          value={quiz.answer}
          onChange={handleChange}
        />

        <button type="submit">Add Quiz</button>
      </form>
    </div>
  );
}

export default AddQuiz;
