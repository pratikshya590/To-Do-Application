import React from "react";
import { deleteTask, updateTask } from "../utils/storage";
import { useNavigate } from "react-router-dom";

const TodoItem = ({ task, refreshTasks }) => {
  const navigate = useNavigate();

  // Toggle completed/pending
  const handleToggle = () => {
    updateTask({ ...task, completed: !task.completed });
    refreshTasks();
  };

  // Delete task
  const handleDelete = () => {
    deleteTask(task.id);
    refreshTasks();
  };

  return (
    <div
      className={`flex justify-between items-center border p-4 rounded mb-2 ${
        task.completed ? "bg-green-100 line-through text-gray-500" : "bg-white"
      }`}
    >
      <div>
        <h3 className="font-bold">{task.title}</h3>
        {task.description && <p className="text-sm">{task.description}</p>}
      </div>

      <div className="flex gap-2">
        {/* Complete / Pending toggle */}
        <button
          onClick={handleToggle}
          className={`px-3 py-1 rounded ${
            task.completed ? "bg-gray-400 text-white hover:bg-gray-500" : "bg-green-500 text-white hover:bg-green-600"
          }`}
        >
          {task.completed ? "Mark Pending" : "Mark Complete"}
        </button>

        {/* Edit */}
        <button
          onClick={() => navigate(`/edit/${task.id}`)}
          className="bg-yellow-400 text-white px-3 py-1 rounded hover:bg-yellow-500"
        >
          Edit
        </button>

        {/* Delete */}
        <button
          onClick={handleDelete}
          className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default TodoItem;
