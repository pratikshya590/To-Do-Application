import React from "react";
import TodoList from "../components/ToDoList";

const Home = () => {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4 dark:text-purple-500">My Tasks</h1>
      <TodoList />
    </div>
  );
};

export default Home;
