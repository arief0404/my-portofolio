import React from "react";
import project2 from "../../assets/project2.jpg";
import { Link } from "react-router-dom";

const ProjectFour = () => {
  return (
    <div className="container my-5">
      <Link to="/" style={{ textDecoration: "none" }}>← Back to Home</Link>

      <h1 className="mt-3">Project Four</h1>

      <img
        src={project2}
        alt="Project Four"
        className="img-fluid rounded my-4"
        style={{ maxHeight: "350px", objectFit: "cover" }}
      />

      <p>Detail untuk project four bisa kamu isi di sini.</p>
    </div>
  );
};

export default ProjectFour;
