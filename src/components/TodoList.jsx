import React, { useState, useEffect } from "react";
import { getTasks, deleteTask, updateTask } from "../utils/storage";
import TodoItem from "./TodoItem";

const TodoList = () => {
  // Separate state for pending and completed tasks
  const [tasks, setTasks] = useState({ pending: [], completed: [] });
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");

  // Refresh tasks from localStorage and split into pending/completed
  const refreshTasks = () => {
    const allTasks = getTasks();
    setTasks({
      pending: allTasks.filter((t) => !t.completed),
      completed: allTasks.filter((t) => t.completed),
    });
  };

  useEffect(() => {
    refreshTasks();
  }, []);

  // Get filtered list based on search + filter
  const filteredTasks = () => {
    let list = [];
    if (filter === "completed") list = tasks.completed;
    else if (filter === "pending") list = tasks.pending;
    else list = [...tasks.pending, ...tasks.completed];

    return list.filter((task) =>
      task.title.toLowerCase().includes(search.toLowerCase())
    );
  };

  return (
    <div>
      {/* Search + Filter */}
      <div className="flex gap-4 mb-4">
        <input
          type="text"
          placeholder="Search by title..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border p-2 rounded flex-1"
        />
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="border p-2 rounded"
        >
          <option value="all">All</option>
          <option value="completed">Completed</option>
          <option value="pending">Pending</option>
        </select>
      </div>

      {/* Render tasks */}
      {filteredTasks().length === 0 ? (
        <p className="text-gray-500">No tasks found.</p>
      ) : (
        filteredTasks().map((task) => (
          <TodoItem key={task.id} task={task} refreshTasks={refreshTasks} />
        ))
      )}
    </div>
  );
};

export default TodoList;
