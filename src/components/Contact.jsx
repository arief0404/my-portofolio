import React from "react";
import { FaInstagram, FaLinkedin, FaGithub, FaWhatsapp } from "react-icons/fa";

const Contact = () => {
  return (
    <section>
      <div className="card-dark text-center">
        <h2>Connect with Me</h2>

        <div className="d-flex justify-content-center gap-4 fs-2 mt-3">
          <a href="https://www.instagram.com/ariefhasibuan13_/" target="_blank" className="accent">
            <FaInstagram />
          </a>

          <a href="https://www.linkedin.com/in/arifsabannahasibuan/" target="_blank" className="accent">
            <FaLinkedin />
          </a>

          <a href="https://github.com/arief0404" target="_blank" className="accent">
            <FaGithub />
          </a>

          {/* WhatsApp */}
          <a
            href="https://wa.me/6285728467137"
            target="_blank"
            className="accent"
          >
            <FaWhatsapp />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;
