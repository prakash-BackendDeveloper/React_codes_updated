import { deleteQuiz } from "../services/QuizService";

function DeleteQuiz({ id, onDeleted }) {
  const handleDelete = async () => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this quiz?",
    );

    if (!confirmDelete) {
      return;
    }

    try {
      await deleteQuiz(id);

      alert("Quiz deleted successfully");

      onDeleted();
    } catch (error) {
      console.error(error);
      alert("Failed to delete quiz");
    }
  };

  return <button onClick={handleDelete}>Delete</button>;
}

export default DeleteQuiz;
