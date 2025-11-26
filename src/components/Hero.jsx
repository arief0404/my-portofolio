import React from "react";
import profile from "../assets/profile.jpg";

const Hero = () => (
  <section className="text-light py-3">
    <div
      className="card-dark d-flex flex-column flex-md-row
                 align-items-center justify-content-between gap-4"
    >
      {/* Text */}
      <div className="text-center text-md-start" style={{ flex: "1" }}>
        <h1 className="display-6 mb-3">
          Hi, I'm <span className="accent">Arif Sa'banna Hasibuan</span>
        </h1>
        <p className="lead">Computer Science • Web Developer</p>
      </div>

      {/* Image */}
      <div className="text-center">
        <img
          src={profile}
          alt="Profile"
          className="img-fluid"
          style={{
            width: "180px",
            height: "210px",
            borderRadius: "50%",
            objectFit: "cover",
            border: "4px solid #4cc9f0",
          }}
        />
      </div>
    </div>
  </section>
);

export default Hero;
