import React, { useState } from "react";

const TodoForm = ({ onAdd }) => {
  // Input box ka text store karne ke liye
  const [task, setTask] = useState("");

  // Form submit hone par
  const handleSubmit = (e) => {
    e.preventDefault(); // Page reload hone se roko

    // Agar input empty nahi hai
    if (task.trim() === "") return;

    onAdd(task);   // Parent ko task bhejo
    setTask("");   // Input clear karo
  };

  return (
    <form onSubmit={handleSubmit} className="mb-8 relative">
      
      {/* Todo input */}
      <input
        type="text"
        placeholder="What needs to be done?"
        value={task}
        onChange={(e) => setTask(e.target.value)}
        className="w-full p-4 pr-16 rounded-2xl bg-white
          shadow-[inset_2px_2px_5px_rgba(0,0,0,0.05),inset_-2px_-2px_5px_rgba(255,255,255,1)]
          focus:outline-none focus:ring-2 focus:ring-purple-400
          text-gray-700 placeholder-gray-400"
      />

      {/* Add button */}
      <button
        type="submit"
        disabled={!task.trim()}
        className="absolute right-2 top-2 bottom-2 px-4
          bg-purple-500 text-white rounded-xl font-bold
          hover:bg-purple-600 disabled:opacity-50
          transition-all active:scale-95"
      >
        Add
      </button>

    </form>
  );
};

export default TodoForm;

