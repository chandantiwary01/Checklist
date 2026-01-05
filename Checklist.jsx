import React, { useState, useEffect } from "react";
import TodoForm from "./components/TodoForm";
import TodoItem from "./components/TodoItem";
import FilterBar from "./components/FilterBar";

// Ye main component hai jo poori checklist app handle krlega
const Checklist = () => {

  //  Todos ka state Pehle localStorage se data lene ki koshish Agar nahi mila to default todos set kar rahe hain
  const [todos, setTodos] = useState(() => {
    const savedTodos = localStorage.getItem("checklist-todos");

    if (savedTodos) {
      return JSON.parse(savedTodos);
    }

    
    return [
      { id: 1, text: "Create a Project", completed: true },
      { id: 2, text: "Break fast done", completed: true },
      { id: 3, text: "Exercise done", completed: true },
      { id: 4, text: "Build a Checklist", completed: false },
      { id: 5, text: "Painting done", completed: false },
    ];
  });

  const [filter, setFilter] = useState("all");

  // Jab bhi todos change hoga, localStorage update ho
  useEffect(() => {
    localStorage.setItem("checklist-todos", JSON.stringify(todos));
  }, [todos]);

  
  const addTodo = (text) => {
    const newTodo = {
      id: Date.now(), // unique id
      text: text,
      completed: false,
    };

    // Naya todo upar add kar rahe hain
    setTodos([newTodo, ...todos]);
  };

  
  const toggleTodo = (id) => {
    const updatedTodos = todos.map((todo) => {
      if (todo.id === id) {
        return { ...todo, completed: !todo.completed };
      }
      return todo;
    });

    setTodos(updatedTodos);
  };

  //  Todo delete karne ka function
  const deleteTodo = (id) => {
    const remainingTodos = todos.filter((todo) => todo.id !== id);
    setTodos(remainingTodos);
  };

  
  const filteredTodos = todos.filter((todo) => {
    if (filter === "active") return !todo.completed;
    if (filter === "completed") return todo.completed;
    return true; // all
  });

  
  const counts = {
    all: todos.length,
    active: todos.filter((t) => !t.completed).length,
    completed: todos.filter((t) => t.completed).length,
  };

  return (
    <div className="min-h-screen bg-purple-50 flex items-center justify-center p-4 font-sans">
      <div className="w-full max-w-md">

        {/* Heading */}
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            My Tasks
          </h1>
          <p className="text-gray-500">
            {counts.active} tasks remaining
          </p>
        </div>

        {/* Add todo form */}
        <TodoForm onAdd={addTodo} />

        {/* Filter buttons */}
        <FilterBar
          filter={filter}
          setFilter={setFilter}
          counts={counts}
        />

        {/* Todo list */}
        <div className="space-y-2">
          {filteredTodos.length > 0 ? (
            filteredTodos.map((todo) => (
              <TodoItem
                key={todo.id}
                todo={todo}
                onToggle={toggleTodo}
                onDelete={deleteTodo}
              />
            ))
          ) : (
            <div className="text-center py-12 text-gray-400">
              No tasks found
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Checklist;
