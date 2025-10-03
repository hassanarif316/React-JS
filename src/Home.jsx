import React from "react";
import "./Home.css";
import Card from "./Card";
import Navbar from "./Navbar";


function Home() {
  const students = [
    { name: "Hassan Arif", roll: "0414", course: "Web Development", department: "Computer Science" },
    { name: "Ali Ahmed", roll: "0415", course: "Web Development", department: "Computer Science" },
    { name: "Usman Ahmed", roll: "0416", course: "Web Development", department: "Computer Science" },
    { name: "Sarim Khan", roll: "0909", course: "Web Development", department: "Computer Science" },
    { name: "Bilal Hussain", roll: "1111", course: "Web Development", department: "Computer Science" }
  ];

  return (
    <div className="home">
      <h1>Welcome to Student Portal</h1>

      
      <div className="card-container">
        {students.map((student, index) => (
          <Card
            key={index}
            name={student.name}
            roll={student.roll}
            course={student.course}
            department={student.department}
          />
        ))}
      </div>
    </div>
  );
}

export default Home;
