import { useState } from "react";
import { updateQuiz } from "../services/QuizService";

function UpdateQuiz({ quiz, onUpdated }) {
  const [updatedQuiz, setUpdatedQuiz] = useState(quiz);

  const handleChange = (e) => {
    setUpdatedQuiz({
      ...updatedQuiz,
      [e.target.name]: e.target.value,
    });
  };

  const handleUpdate = async () => {
    try {
      await updateQuiz(quiz.id, updatedQuiz);

      alert("Quiz updated successfully");

      onUpdated();
    } catch (error) {
      console.error(error);
      alert("Failed to update quiz");
    }
  };

  return (
    <div>
      <input
        name="question"
        value={updatedQuiz.question}
        onChange={handleChange}
      />

      <input
        name="optionA"
        value={updatedQuiz.optionA}
        onChange={handleChange}
      />

      <input
        name="optionB"
        value={updatedQuiz.optionB}
        onChange={handleChange}
      />

      <input
        name="optionC"
        value={updatedQuiz.optionC}
        onChange={handleChange}
      />

      <input
        name="optionD"
        value={updatedQuiz.optionD}
        onChange={handleChange}
      />

      <input name="answer" value={updatedQuiz.answer} onChange={handleChange} />

      <button onClick={handleUpdate}>Update</button>
    </div>
  );
}

export default UpdateQuiz;
