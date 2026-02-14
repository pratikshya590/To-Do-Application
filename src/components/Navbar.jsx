import React from "react";
import { NavLink } from "react-router-dom";

const Navbar = () => {
  // Active link style
  const linkClass = ({ isActive }) =>
    isActive
      ? "bg-purple-600 text-white px-4 py-2 rounded" 
      : "text-purple-600 hover:bg-purple-100 px-4 py-2 rounded"; 

  return (
    <nav className="bg-white shadow-md sticky top-0 z-10">
      <div className="container mx-auto flex justify-between items-center p-4">
        {/* App title */}
        <h1 className="text-2xl font-bold text-purple-600">To-Do App</h1>

        {/* Navigation links */}
        <div className="flex gap-4">
          <NavLink to="/home" className={linkClass}>
            Home
          </NavLink>
          <NavLink to="/add" className={linkClass}>
            Add Task
          </NavLink>
          <NavLink to="/edit" className={linkClass}>
            Edit Tasks
          </NavLink>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
