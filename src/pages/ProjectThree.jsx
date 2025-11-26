import React from "react";
import project2 from "../assets/project2.jpg";
import { Link } from "react-router-dom";

const ProjectThree = () => {
  return (
    <div className="container my-5">
      <Link to="/" style={{ textDecoration: "none" }}>← Back to Home</Link>

      <h1 className="mt-3">Project Three</h1>

      <img
        src={project2}
        alt="Project Three"
        className="img-fluid rounded my-4"
        style={{ maxHeight: "350px", objectFit: "cover" }}
      />

      <p>Detail lengkap project three kamu di sini.</p>
    </div>
  );
};

export default ProjectThree;
