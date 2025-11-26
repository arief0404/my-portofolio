import React from "react";
import { useParams, Link } from "react-router-dom";

// Project thumbnail images
import project1 from "../assets/project1.jpg";
import project2 from "../assets/project2.jpg";

// Import 20 slide Project 1
import p1_page1 from "../assets/Project1/satu.jpg";
import p1_page2 from "../assets/Project1/dua.jpg";
import p1_page3 from "../assets/Project1/tiga.jpg";
import p1_page4 from "../assets/Project1/empat.jpg";
import p1_page5 from "../assets/Project1/lima.jpg";
import p1_page6 from "../assets/Project1/enam.jpg";
import p1_page7 from "../assets/Project1/tujuh.jpg";
import p1_page8 from "../assets/Project1/delapan.jpg";
import p1_page9 from "../assets/Project1/sembilan.jpg";
import p1_page10 from "../assets/Project1/sepuluh.jpg";
import p1_page11 from "../assets/Project1/sebelas.jpg";
import p1_page12 from "../assets/Project1/duabelas.jpg";
import p1_page13 from "../assets/Project1/tigabelas.jpg";
import p1_page14 from "../assets/Project1/empatbelas.jpg";
import p1_page15 from "../assets/Project1/limabelas.jpg";
import p1_page16 from "../assets/Project1/enambelas.jpg";
import p1_page17 from "../assets/Project1/tujuhbelas.jpg";
import p1_page18 from "../assets/Project1/delapanbelas.jpg";
import p1_page19 from "../assets/Project1/sembilanbelas.jpg";
import p1_page20 from "../assets/Project1/duapuluh.jpg";

// Project List
const projects = [
  {
    id: 1,
    title: "Internship Project",
    image: project1,
    pages: [
      { image: p1_page1, desc: "Sistem e-commerce ini dirancang untuk mengelola pengguna, produk, pesanan, dan detail pengiriman secara terintegrasi melalui tabel users, products, orders, orders_product, orders_detail, brands, categories, dan locations agar admin dapat mengatur inventori dan customer dapat melakukan transaksi dengan efisien." },
      { image: p1_page2, desc: "Prototype Admin dirancang untuk menampilkan dashboard admin pada website e-commerce, sehingga admin bisa melihat dan mengelola semua data penting dengan mudah. Di dalamnya termasuk fitur login, pengelolaan produk, kategori, lokasi, merek, pesanan, dan data pelanggan. Tujuan prototype ini adalah untuk memvisualisasikan alur kerja admin sebelum sistem dikembangkan, agar penggunaan dashboard lebih intuitif dan efisien." },
      { image: p1_page3, desc: "Prototype Customer dirancang untuk menampilkan tampilan website bagi pelanggan, mulai dari registrasi, login, melihat landing page, katalog produk, detail produk, menambahkan produk ke keranjang, hingga proses checkout dan pembayaran. Tujuan prototype ini adalah untuk memastikan pengalaman belanja yang mudah dan nyaman bagi pelanggan sebelum website dikembangkan secara penuh." },
      { image: p1_page4, desc: "Halaman login admin dengan email & password, dilengkapi proteksi password dan autentikasi untuk akses terbatas." },
      { image: p1_page5, desc: "Halaman utama dashboard dengan navigasi sidebar dan breadcrumb untuk akses cepat ke fitur utama." },
      { image: p1_page6, desc: "Halaman untuk menambah, mengedit, atau menghapus kategori produk dengan konfirmasi penghapusan." },
      { image: p1_page7, desc: "Halaman untuk mengelola lokasi penyimpanan produk, termasuk tambah, edit, dan hapus lokasi." },
      { image: p1_page8, desc: "Halaman pengelolaan merek produk, memungkinkan admin menambah, mengubah, atau menghapus brand." },
      { image: p1_page9, desc: "Halaman pengelolaan produk dengan info harga, status, total penjualan, dan opsi tambah, edit, hapus." },
      { image: p1_page10, desc: "Halaman untuk melihat dan mengelola semua pesanan, termasuk detail produk, pelanggan, total harga, dan status order." },
      { image: p1_page11, desc: "Halaman menampilkan data pelanggan, email, dan total transaksi yang telah dilakukan." },
      { image: p1_page12, desc: "Halaman registrasi untuk customer baru, dengan form input nama, email, dan password yang terenkripsi." },
      { image: p1_page13, desc: "Halaman login customer dengan autentikasi aman untuk mengakses akun." },
      { image: p1_page14, desc: "Halaman utama untuk menampilkan konten dan promosi produk." },
      { image: p1_page15, desc: "Halaman daftar produk dengan fitur pencarian dan filter berdasarkan kategori atau harga." },
      { image: p1_page16, desc: "Halaman menampilkan informasi lengkap produk, termasuk deskripsi, harga, dan stok." },
      { image: p1_page17, desc: "Halaman untuk menambahkan produk, mengatur jumlah pembelian, dan mengisi alamat untuk checkout." },
      { image: p1_page18, desc: "Halaman proses pembayaran setelah checkout, memudahkan customer menyelesaikan transaksi." },
      { image: p1_page19, desc: "Halaman menampilkan konfirmasi pembayaran dan rincian transaksi yang berhasil." },
      { image: p1_page20, desc: "Tabel Order Detail yang menampilkan secara detail data customer yang telah selesai melakukan proses pembelian" },
    ],
  },

  {
    id: 2,
    title: "Project Two",
    image: project2,
    pages: [{ image: project2, desc: "Slide pertama untuk Project Two." }],
  },

  {
    id: 3,
    title: "Project Three",
    image: project2,
    pages: [{ image: project2, desc: "Slide pertama untuk Project Three." }],
  },

  {
    id: 4,
    title: "Project Four",
    image: project2,
    pages: [{ image: project2, desc: "Slide pertama untuk Project Four." }],
  },
];

const ProjectDetail = () => {
  const { id } = useParams();
  const project = projects.find((p) => p.id === parseInt(id));

  if (!project) return <p className="text-white">Project tidak ditemukan.</p>;

  return (
    <div className="container my-5">

      {/* Back Button */}
      <Link to="/" className="btn btn-secondary mb-4">
        ← Back to Profile
      </Link>

      {/* Card with glassmorphism */}
      <div
        className="p-4 shadow-lg rounded-4"
        style={{
          backdropFilter: "blur(20px)",
          background: "rgba(255, 255, 255, 0.25)",
          border: "1px solid rgba(255, 255, 255, 0.4)",
          backgroundImage:
            "linear-gradient(135deg, rgba(255,255,255,0.3), rgba(255,255,255,0.1))",
        }}
      >
        <h2
          className="text-center mb-4 fw-bold"
          style={{ color: "#ffffff" }}
        >
          {project.title}
        </h2>

        {/* Carousel */}
        <div
          id="projectCarousel"
          className="carousel slide position-relative"
          data-bs-ride="carousel"
        >
          <div className="carousel-inner">
            {project.pages.map((page, index) => (
              <div
                key={index}
                className={`carousel-item ${index === 0 ? "active" : ""}`}
              >
                <div className="text-center">
                  <img
                    src={page.image}
                    alt={`slide ${index + 1}`}
                    className="d-block mx-auto rounded-3 shadow"
                    style={{
                      width: "100%",
                      maxWidth: "650px",
                      height: "auto",
                      objectFit: "contain",
                    }}
                  />
                </div>

                <p className="mt-3 text-center fs-5 fw-semibold text-white">
                  {page.desc}
                </p>
              </div>
            ))}
          </div>

          {/* Custom Arrow Buttons */}
          <button
            className="carousel-control-prev"
            type="button"
            data-bs-target="#projectCarousel"
            data-bs-slide="prev"
            style={{ width: "60px" }}
          >
            <span
              className="carousel-control-prev-icon"
              aria-hidden="true"
              style={{
                filter: "invert(1)",
                backgroundColor: "rgba(0,0,0,0.4)",
                padding: "15px",
                borderRadius: "50%",
              }}
            ></span>
          </button>

          <button
            className="carousel-control-next"
            type="button"
            data-bs-target="#projectCarousel"
            data-bs-slide="next"
            style={{ width: "60px" }}
          >
            <span
              className="carousel-control-next-icon"
              aria-hidden="true"
              style={{
                filter: "invert(1)",
                backgroundColor: "rgba(0,0,0,0.4)",
                padding: "15px",
                borderRadius: "50%",
              }}
            ></span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetail;
