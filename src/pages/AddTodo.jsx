import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { addTask } from "../utils/storage";

const AddTodo = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return alert("Title is required");

    addTask({ title, description });
    navigate("/");
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Add Task</h1>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="border p-2 rounded"
        />
        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="border p-2 rounded"
        />
        <button className="bg-sky-400 text-white p-2 rounded hover:bg-sky-400">
          Add Task
        </button>
      </form>
    </div>
  );
};

export default AddTodo;
