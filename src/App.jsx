import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Pages
import Home from "./pages/Home";
import AddTodo from "./pages/AddTodo";
import EditTodo from "./pages/EditTodo";

// Navbar
import Navbar from "./components/Navbar";

const App = () => {
  return (
    <Router>
      {/* Navbar */}
      <Navbar />

      {/* Page content */}
      <div className="container mx-auto p-4 mt-6">
        <Routes>
          <Route path="/home" element={<Home />} />
          <Route path="/add" element={<AddTodo />} />
          <Route path="/edit" element={<EditTodo />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </div>
    </Router>
  );
};

export default App;
