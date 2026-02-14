import React from "react";
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <header className="bg-blue-600 text-white p-4 flex justify-between items-center">
      <h1 className="text-xl font-bold">My To-Do App</h1>
      <nav>
        <Link className="mr-4 hover:underline" to="/">Home</Link>
        <Link className="hover:underline" to="/add">Add Task</Link>
      </nav>
    </header>
  );
};

export default Header;