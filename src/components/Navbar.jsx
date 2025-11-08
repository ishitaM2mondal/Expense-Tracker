import React from "react";
import { NavLink } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="expense-logo">💰 Expense Tracker</div>
      <div className="nav-links">
        <NavLink
          to="/"
          end
          className={({ isActive }) => (isActive ? "active" : "")}
        >
          Home
        </NavLink>

        <NavLink
          to="/add"
          className={({ isActive }) => (isActive ? "active" : "")}
        >
          Add Expense
        </NavLink>

      </div>
    </nav>
  );
};

export default Navbar;
