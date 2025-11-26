import React from "react";
import project1 from "../assets/project1.jpg";
import { Link } from "react-router-dom";

const ProjectOne = () => {
  return (
    <div className="container my-5">
      <Link to="/" style={{ textDecoration: "none" }}>← Back to Home</Link>

      <h1 className="mt-3">Project One</h1>

      <img
        src={project1}
        alt="Project One"
        className="img-fluid rounded my-4"
        style={{ maxHeight: "350px", objectFit: "cover" }}
      />

      <p>
        Ini halaman detail untuk Project One.  
        Kamu bisa memasukkan penjelasan lengkap, proposal PDF, gambar-gambar,
        studi kasus, atau penjelasan lain.
      </p>

      <p>
        Jika mau, halaman ini bisa kamu desain mirip portfolio profesional dengan layout 2 kolom, gallery, atau section terpisah.
      </p>
    </div>
  );
};

export default ProjectOne;
