import React from "react";
import project2 from "../assets/project2.jpg";
import { Link } from "react-router-dom";

const ProjectTwo = () => {
  return (
    <div className="container my-5">
      <Link to="/" style={{ textDecoration: "none" }}>← Back to Home</Link>

      <h1 className="mt-3">Project Two</h1>

      <img
        src={project2}
        alt="Project Two"
        className="img-fluid rounded my-4"
        style={{ maxHeight: "350px", objectFit: "cover" }}
      />

      <p>Ini detail lengkap dari Project Two yang bisa kamu isi sesuai kebutuhan.</p>
    </div>
  );
};

export default ProjectTwo;
