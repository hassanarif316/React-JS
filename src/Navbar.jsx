import React from "react";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-logo"> SMS</div>
      <ul className="navbar-links">
        <li><a href="#"> Home</a></li>
        <li><a href="#"> Results</a></li>
        <li><a href="#"> Courses</a></li>
        <li><a href="#"> About</a></li>
      </ul>
    </nav>
  );
}

export default Navbar;
