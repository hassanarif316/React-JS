import React from "react";
import "./Card.css";

function StudentCard({ name, roll, course, department }) {
  return (
    <div className="student-card">
      <h2> {name}</h2>
      <hr />
      <p><strong>Roll No:</strong> {roll}</p>
      <p><strong>Course:</strong> {course}</p>
      <p><strong>Department:</strong> {department}</p>
    </div>
  );
}

export default StudentCard;
