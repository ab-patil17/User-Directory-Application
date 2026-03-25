// src/App.tsx
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import UserListPage from "./pages/UserListPage";
import AddUserPage from "./pages/AddUserPage";
import { usersData } from "./data/users";

const App: React.FC = () => {
  // For initial app load we are adding default users as we are just using Sample data for testing.
  const LocalItems = localStorage.getItem("users");
  if (!LocalItems) {
    localStorage.setItem("users", JSON.stringify(usersData));
  }

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/users" element={<UserListPage />} />
        <Route path="/add-user" element={<AddUserPage />} />
      </Routes>
    </Router>
  );
};

export default App;