import React from "react";
import { Link } from "react-router-dom";
import empatbelas from "../assets/Project1/empatbelas.jpg";
import project2 from "../assets/project2.jpg";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

const projects = [
  { id: 1, title: "Internship Project", image: empatbelas },
  { id: 2, title: "Project Two", image: project2 },
  { id: 3, title: "Project Three", image: project2 },
  { id: 4, title: "Project Four", image: project2 },
];

const Portfolio = () => (
  <section>
    <h2 className="text-center mb-4">My Projects</h2>

    <div className="position-relative">
      <Swiper
        modules={[Autoplay, Navigation]}
        spaceBetween={20}
        slidesPerView={1}
        loop={true}
        autoplay={{ delay: 4000, disableOnInteraction: false }}
        navigation={{ nextEl: ".swiper-button-next-custom", prevEl: ".swiper-button-prev-custom" }}
        breakpoints={{ 768: { slidesPerView: 2 }, 1024: { slidesPerView: 3 } }}
        style={{ paddingBottom: "1rem" }}
      >
        {projects.map((p) => (
          <SwiperSlide key={p.id}>
            <Link
              to={`/project/${p.id}`}
              style={{ textDecoration: "none", color: "inherit" }}
            >
              <div className="card-dark">
                <img
                  src={p.image}
                  alt={p.title}
                  className="img-fluid rounded mb-3"
                  style={{ height: "200px", width: "100%", objectFit: "cover" }}
                />
                <h3>{p.title}</h3>
              </div>
            </Link>
          </SwiperSlide>
        ))}
      </Swiper>

      <div className="swiper-button-prev-custom">❮</div>
      <div className="swiper-button-next-custom">❯</div>
    </div>
  </section>
);

export default Portfolio;
