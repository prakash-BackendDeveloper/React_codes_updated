import React, { useState } from "react";

export default function TodoApp() {
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState([]);

  // Add Task
  const addTask = () => {
    if (!task.trim()) return;

    const newTodo = {
      id: Date.now(),
      text: task,
      completed: false,
    };

    setTodos([...todos, newTodo]);
    setTask("");
  };

  // Delete Task
  const deleteTask = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  // Toggle Complete
  const toggleComplete = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    );
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="bg-white p-6 rounded-xl shadow-md w-96">
        <h1 className="text-2xl font-bold mb-4 text-center">Todo App 📝</h1>

        {/* Input */}
        <div className="flex mb-4">
          <input
            type="text"
            placeholder="Enter task..."
            className="flex-1 p-2 border rounded-l"
            value={task}
            onChange={(e) => setTask(e.target.value)}
          />
          <button
            onClick={addTask}
            className="bg-blue-500 text-white px-4 rounded-r"
          >
            Add
          </button>
        </div>

        {/* Task List */}
        <div className="space-y-2">
          {todos.length > 0 ? (
            todos.map((todo) => (
              <div
                key={todo.id}
                className="flex justify-between items-center bg-gray-50 p-2 rounded"
              >
                <span
                  onClick={() => toggleComplete(todo.id)}
                  className={`cursor-pointer ${
                    todo.completed ? "line-through text-gray-400" : ""
                  }`}
                >
                  {todo.text}
                </span>

                <button
                  onClick={() => deleteTask(todo.id)}
                  className="text-red-500"
                >
                  ❌
                </button>
              </div>
            ))
          ) : (
            <p className="text-gray-500 text-center">No tasks yet</p>
          )}
        </div>
      </div>
    </div>
  );
}
