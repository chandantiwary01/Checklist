import React from "react";
import { Trash2, Check } from "lucide-react";

// Ye component ek single todo item ko show karta hai
// todo      → todo ka data (id, text, completed)
// onToggle  → complete / incomplete karne ka function
// onDelete  → todo delete karne ka function

const TodoItem = ({ todo, onToggle, onDelete }) => {
  return (
    <div
      className={`flex items-center justify-between p-4 mb-3 rounded-xl bg-white shadow-md
        ${todo.completed ? "opacity-70" : ""}
      `}
    >
      {/* Left side: checkbox + text */}
      <div className="flex items-center gap-3 flex-1">

        {/* Complete button */}
        <button
          onClick={() => onToggle(todo.id)} // todo complete toggle
          className={`w-6 h-6 rounded-full border flex items-center justify-center
            ${todo.completed ? "bg-green-500 border-green-500" : "border-gray-400"}
          `}
        >
          {/* Tick sirf complete hone par dikhega */}
          {todo.completed && <Check size={14} color="white" />}
        </button>

        
        <span
          className={`text-gray-700
            ${todo.completed ? "line-through text-gray-400" : ""}
          `}
        >
          {todo.text}
        </span>
      </div>

      {/* Delete button */}
      <button
        onClick={() => onDelete(todo.id)} // todo delete
        className="p-2 text-gray-400 hover:text-red-500"
      >
        <Trash2 size={18} />
      </button>
    </div>
  );
};

export default TodoItem;

