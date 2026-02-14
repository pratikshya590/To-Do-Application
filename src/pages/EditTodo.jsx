// src/pages/EditTodo.jsx
import React, { useState, useEffect } from "react";
import { getTasks, updateTask, deleteTask } from "../utils/storage";

const EditTodo = () => {
  const [tasks, setTasks] = useState([]);
  const [editedTasks, setEditedTasks] = useState({}); // store inline edits

  useEffect(() => {
    const allTasks = getTasks();
    setTasks(allTasks);

    // initialize editedTasks state
    const edits = {};
    allTasks.forEach((t) => {
      edits[t.id] = { title: t.title, description: t.description || "" };
    });
    setEditedTasks(edits);
  }, []);

  // Save changes to a single task
  const handleSave = (id) => {
    const task = tasks.find((t) => t.id === id);
    if (!task) return;
    const updatedTask = {
      ...task,
      title: editedTasks[id].title,
      description: editedTasks[id].description,
    };
    updateTask(updatedTask);
    setTasks(getTasks()); // refresh
  };

  // Mark as completed
  const markCompleted = (id) => {
    const task = tasks.find((t) => t.id === id);
    if (!task || task.completed) return;
    updateTask({ ...task, completed: true });
    setTasks(getTasks());
  };

  // Delete task
  const handleDelete = (id) => {
    deleteTask(id);
    setTasks(getTasks());
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Manage Tasks</h1>
      {tasks.length === 0 ? (
        <p className="text-gray-500 italic">No tasks yet. Add some tasks!</p>
      ) : (
        <ul className="space-y-4">
          {tasks.map((task) => (
            <li
              key={task.id}
              className="border p-4 rounded flex justify-between items-center"
            >
              {/* Editable fields */}
              <div className="flex flex-col">
                <input
                  type="text"
                  value={editedTasks[task.id]?.title || ""}
                  onChange={(e) =>
                    setEditedTasks({
                      ...editedTasks,
                      [task.id]: {
                        ...editedTasks[task.id],
                        title: e.target.value,
                      },
                    })
                  }
                  className="border p-1 rounded mb-1 w-64"
                />
                <textarea
                  value={editedTasks[task.id]?.description || ""}
                  onChange={(e) =>
                    setEditedTasks({
                      ...editedTasks,
                      [task.id]: {
                        ...editedTasks[task.id],
                        description: e.target.value,
                      },
                    })
                  }
                  className="border p-1 rounded w-64"
                  placeholder="Description"
                />
                <div className="mt-1">
                  {task.completed ? (
                    <span className="text-green-600 font-semibold">
                      Completed
                    </span>
                  ) : (
                    <span className="text-red-600 font-semibold">Pending</span>
                  )}
                </div>
              </div>

              {/* Action buttons */}
              <div className="flex flex-col gap-2">
                <button
                  className={`px-2 py-1 rounded text-white ${
                    task.completed
                      ? "bg-gray-400 cursor-not-allowed"
                      : "bg-orange-400 hover:bg-orange-500"
                  }`}
                  onClick={() => markCompleted(task.id)}
                  disabled={task.completed}
                >
                  Task Completed
                </button>
                <button
                  className="bg-blue-400 text-white px-2 py-1 rounded hover:bg-blue-500"
                  onClick={() => handleSave(task.id)}
                >
                  Save
                </button>
                <button
                  className="bg-red-400 text-white px-2 py-1 rounded hover:bg-red-500"
                  onClick={() => handleDelete(task.id)}
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default EditTodo;
