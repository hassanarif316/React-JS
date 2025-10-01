import React from "react";
import "./Home.css";
import Card from "./Card";
import Navbar from "./Navbar";


function Home() {
  return (
    <div>
      <Navbar />
      <div className="home-container">
        <div>
          <h1>Student Portal</h1>
          <hr />
          <br />

          <Card
            name="Hassan Arif"
            roll="0414"
            course="Web Development"
            department="Computer Science"
          />
           <Card
            name="Haris Ali"
            roll="0415"
            course="Web Development"
            department="Computer Science"
          />
           <Card
            name="Babar Azam"
            roll="0416"
            course="Web Development"
            department="Computer Science"
          />
        </div>
      </div>
    </div>
    
  );
}

export default Home;
