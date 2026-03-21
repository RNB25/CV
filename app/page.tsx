"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
export default function Home() {
  const [activeSection, setActiveSection] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["home", "about", "education", "experience", "projects", "contact"];
      for (const sec of sections) {
        const el = document.getElementById(sec);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 80 && rect.bottom >= 80) {
            setActiveSection(sec);
          }
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const navLinks = [
    { id: "home", label: "Home" },
    { id: "about", label: "Tentang" },
    { id: "education", label: "Pendidikan" },
    { id: "experience", label: "Pengalaman" },
    { id: "projects", label: "Proyek" },
    { id: "contact", label: "Kontak" },
  ];
  const description_main = "Lulusan S1 Ilmu Komputer Universitas Pertamina dengan passion di bidang Data Science, Machine Learning, Deep Learning, Data Analyst dan Web Development."
  const skills = [
    "Laravel", "MySQL", "JavaScript", "HTML/CSS", "Bootstrap",
    "Tailwind CSS", "Next.js", "SEO", "Project Management", "Data Analysis", 
    "Machine Learning", "Deep Learning", "Python", "Git", "Agile Methodology"
  ];

  const skills_career = [
    {
      name: "Data & AI Skills",
      skills: ["Data Analysis", "Machine Learning", "Deep Learning", "Python", "Data Visualization", "Pandas", "NumPy", "Scikit-learn", "TensorFlow", "Keras", "BeautifulSoup", "Selenium"]
    },
    {
      name: "Web Development",
      skills: ["Laravel", "MySQL", "JavaScript", "HTML/CSS", "Bootstrap", "Tailwind CSS", "Next.js", "SEO", "Project Management", "Git", "Agile Methodology"]
    }
  ];

  const projects = [
    {
      name: "Peningkatan Performa Website Universitas Pertamina",
      period: "Jan 2025 – Ags 2025",
      client: "Fungsi IT Universitas Pertamina",
      tech: ["SEO", "Front-End Optimization", "Performance Testing"],
      desc: "Analisis dan optimasi performa landing page universitas: loading time, responsivitas, ukuran file, dan implementasi teknik SEO dasar.",
      color: "#2563eb",
    },
    {
      name: "Photoblast – Photobooth Berbasis Web",
      period: "Sept 2023 – Jan 2024",
      client: "PT. Pamulang Harapan Bangsa",
      tech: ["Web App", "Team Lead"],
      desc: "Memimpin pengembangan aplikasi photobooth berbasis website yang digunakan sehari-hari, meliputi implementasi dan uji coba standar produksi.",
      color: "#7c3aed",
    },
    {
      name: "Website Perpustakaan Online",
      period: "Mar 2023 – Ags 2023",
      client: "SMKN 1 Kepanjen",
      tech: ["Laravel", "MySQL", "Bootstrap"],
      desc: "Sistem perpustakaan digital dengan fitur katalog buku, login multi-role (admin/guru/siswa), peminjaman & pengembalian, dan dashboard laporan.",
      color: "#059669",
    },
    {
      name: "MyDiary – Web App Curhat Online",
      period: "Ags 2025 – Sep 2025",
      client: "Personal Project / Client Request",
      tech: ["Laravel", "MySQL", "Tailwind", "DOKU"],
      desc: "Aplikasi diary harian dengan mood tracking, sistem trial 20 hari, langganan bulanan, dan integrasi payment gateway DOKU.",
      color: "#db2777",
    },
    {
      name: "Athena Buket – Landing Page & E-Commerce",
      period: "Sep 2025",
      client: "Personal Project / Client Request",
      tech: ["Laravel", "MySQL", "Tailwind", "DOKU"],
      desc: "Landing page dan e-commerce buket bunga dengan katalog produk, keranjang belanja, checkout, manajemen pesanan, dan pembayaran online.",
      color: "#d97706",
    },
  ];

  return (
    <main className="root">
      {/* NAV */}
      <nav className="nav">
        <div className="nav-inner">
          <span className="nav-logo" onClick={() => scrollTo("home")}>RNB</span>
          <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu">
            <span className={`bar ${menuOpen ? "open1" : ""}`}></span>
            <span className={`bar ${menuOpen ? "open2" : ""}`}></span>
            <span className={`bar ${menuOpen ? "open3" : ""}`}></span>
          </button>
          <ul className={`nav-links ${menuOpen ? "nav-open" : ""}`}>
            {navLinks.map((l) => (
              <li key={l.id}>
                <button
                  className={`nav-link ${activeSection === l.id ? "active" : ""}`}
                  onClick={() => scrollTo(l.id)}
                >
                  {l.label}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {/* HERO */}
      <section id="home" className="hero">
        <div className="hero-bg-grid"></div>
        <div className="hero-content">
          <div className="hero-photo-wrap">
            <div className="hero-photo-ring">
              <div className="hero-photo-placeholder">
                <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <circle cx="12" cy="8" r="4" />
                  <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
                </svg>
                {/* <p>Upload Foto</p> */}
              </div>
              <Image src="/foto_diri2.png" alt="Rofi Nabhan Basil" fill className="hero-photo-img" />
            </div>
            <div className="hero-badge">Available for Work</div>
          </div>
          <div className="hero-text">
            <p className="hero-greeting">Halo, saya</p>
            <h1 className="hero-name">Rofi Nabhan<br /><span>Basil</span></h1>
            <div className="hero-tags">
              <span className="tag tag-purple">AI Engineer</span>
              <span className="tag tag-green">Data Analyst</span>
              <span className="tag tag-blue">Web Developer</span>
            </div>
            <p className="hero-desc">
              {description_main}
            </p>
            <div className="hero-cta">
              <button className="btn-primary" onClick={() => scrollTo("projects")}>Lihat Proyek</button>
              <button className="btn-secondary" onClick={() => scrollTo("contact")}>Hubungi Saya</button>
            </div>
          </div>
        </div>
      </section>

      <section id="portofolio-project" className="mb-16">
        <div className="container">
          {/* Portfolio Links */}
          <div className="portfolio-links">
            <h3 className="flex justify-center">
              <span className="">Portfolio Data Analyst & Data Scientist</span>
            </h3>
            <div className="pf-links">
              <a href="https://docs.google.com/spreadsheets/d/19CZHNS1daB-KSgK-hJ072UUG9yirTOsAcUlzkJ0HE0o/edit?gid=0#gid=0" target="_blank" rel="noopener noreferrer" className="pf-link">
                📊 Data Analyst Portfolio
              </a>
              <a href="https://docs.google.com/spreadsheets/d/1ugL7aW_zgLCKNAqkcgLUn58mUPqEsuujgErIHt9mG2g/edit?gid=550799404#gid=550799404" target="_blank" rel="noopener noreferrer" className="pf-link">
                🔬 Data Scientist Portfolio
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="section about-section">
        <div className="container">
          <div className="section-label">Tentang Saya</div>
          <h2 className="section-title">Siapa Saya?</h2>
          <div className="about-grid">
            <div className="about-text">
              <p>
                Saya adalah lulusan S1 Ilmu Komputer dari Universitas Pertamina dengan minat utama pada bidang <strong>Data Science</strong>. Memiliki ketertarikan yang kuat terhadap teknologi baru, serta tantangan yang mendorong pengembangan diri.
              </p>
              <p>
                Terbiasa belajar secara mandiri, adaptif terhadap perubahan, dan senang mengeksplorasi solusi kreatif. Berkomitmen untuk terus berkembang serta memberikan kontribusi positif di lingkungan kerja profesional.
              </p>
              <div className="about-info">
                <div className="info-item"><span className="info-label">📍 Lokasi</span><span>Jl. Puyuh Raya Blok E.464</span></div>
                <div className="info-item"><span className="info-label">📞 Telepon</span><span>0821-2497-5759</span></div>
                <div className="info-item"><span className="info-label">✉️ Email</span><span>rofinb123@gmail.com</span></div>
                <div className="info-item"><span className="info-label">🌐 Bahasa</span><span>Indonesia, Inggris (Menengah)</span></div>
              </div>
            </div>
            <div className="skills-wrap">
              <h3 className="skills-title">Tech Stack & Keahlian</h3>
              <div className="skills-grid">  
                {skills_career.map((p) => (
                  <div key={p.name} className="project-card">
                    <div className="project-accent-bar"></div>
                    <div className="project-header">
                      <div>
                        <h3 className="project-name">{p.name}</h3>
                      </div>
                    </div>
                    <div className="project-tech">
                      {p.skills.map((t) => (
                        <span key={t} className="tech-badge">{t}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* EDUCATION */}
      <section id="education" className="section edu-section">
        <div className="container">
          <div className="section-label">Pendidikan</div>
          <h2 className="section-title">Riwayat Akademik</h2>
          <div className="edu-card">
            <div className="edu-icon">🎓</div>
            <div className="edu-info">
              <div className="edu-header">
                <div>
                  <h3>Universitas Pertamina</h3>
                  <p className="edu-degree">S1 – Ilmu Komputer</p>
                </div>
                <div className="edu-meta">
                  <span className="edu-period">2020 – 2025</span>
                </div>
              </div>
              <div className="courses-label"> Judul Skripsi : <span>Optimization of Web Access Speed Improvement Through Load Size Reduction on the Client</span></div>
              <div className="courses">
                <p className="courses-label">Mata Kuliah Relevan:</p>
                <div className="courses-list">
                  {["Algoritma & Struktur Data", "Basis Data", "Pemrograman Web", "Rekayasa Perangkat Lunak", "Analisis & Desain Sistem Informasi", "Analisis Data", "Statistika & Probabilitas"].map((c) => (
                    <span key={c} className="course-tag">{c}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section id="experience" className="section exp-section">
        <div className="container">
          <div className="section-label">Pengalaman</div>
          <h2 className="section-title">Perjalanan Karir & Organisasi</h2>
          <div className="timeline">
            <div className="timeline-item">
              <div className="timeline-dot work"></div>
              <div className="timeline-card">
                <span className="timeline-type">Pengalaman Kerja</span>
                <h3>Direktorat Pendidikan – Universitas Pertamina</h3>
                <p className="timeline-role">Administrasi</p>
                <p className="timeline-period">Okt 2025 – Jan 2026</p>
                <p className="timeline-desc">Bertanggung jawab dalam mendukung administrasi akademik meliputi persiapan dan pendistribusian dokumen ujian, pengelolaan berita acara, penanganan ijazah dan SKPI, serta pengawasan ujian.</p>
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-dot work"></div>
              <div className="timeline-card">
                <span className="timeline-type">Asisten Praktikum</span>
                <h3>Universitas Pertamina</h3>
                <p className="timeline-role">Asisten Praktikum – Ilmu Komputer</p>
                <p className="timeline-period">2021 – 2024</p>
                <p className="timeline-desc">Membimbing mahasiswa dalam kegiatan praktikum untuk 3 mata kuliah:</p>
                <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem", marginTop: "0.6rem" }}>
                  {[
                    { icon: "⚙️", name: "Algoritma & Struktur Data", tech: "C++", period: "2021 – 2022" },
                    { icon: "☕", name: "Pemrograman Berorientasi Object", tech: "Java", period: "2022 – 2023" },
                    { icon: "🌐", name: "Pengembangan Web", tech: "Laravel", period: "2023 – 2024" },
                  ].map((mk) => (
                    <div key={mk.name} style={{
                      display: "flex", alignItems: "center", justifyContent: "space-between",
                      background: "var(--surface2)", borderRadius: 8, padding: "0.5rem 0.75rem",
                      flexWrap: "wrap", gap: "0.4rem",
                    }}>
                      <span style={{ fontSize: "0.83rem", display: "flex", alignItems: "center", gap: "0.4rem" }}>
                        <span>{mk.icon}</span>
                        <span style={{ color: "var(--text)" }}>{mk.name}</span>
                      </span>
                      <div style={{ display: "flex", gap: "0.4rem", alignItems: "center" }}>
                        <span style={{
                          fontSize: "0.72rem", fontWeight: 600,
                          background: "rgba(59,130,246,0.15)", color: "var(--blue)",
                          border: "1px solid rgba(59,130,246,0.25)",
                          padding: "0.1rem 0.5rem", borderRadius: 5,
                        }}>{mk.tech}</span>
                        <span style={{ fontSize: "0.72rem", color: "var(--text-muted)" }}>{mk.period}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="timeline-item">
              <div className="timeline-dot org"></div>
              <div className="timeline-card">
                <span className="timeline-type org-type">Organisasi</span>
                <h3>Himpunan Mahasiswa Ilmu Komputer</h3>
                <p className="timeline-role">Departmen Pendidikan & IT – Ketua Divisi Manajemen Proyek</p>
                <p className="timeline-period">Mar 2021 – Sept 2023</p>
                <p className="timeline-desc">Merencanakan dan mengatur program kerja, mengoordinasikan tim, serta memantau dan mengevaluasi hasil kegiatan untuk mencapai target yang ditetapkan.</p>
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-dot org"></div>
              <div className="timeline-card">
                <span className="timeline-type org-type">Organisasi</span>
                <h3>Unit Kegiatan Mahasiswa Wirausaha</h3>
                <p className="timeline-role">Departmen Humas – Ketua Divisi Kerjasama</p>
                <p className="timeline-period">Mar 2021 – Sept 2023</p>
                <p className="timeline-desc">Menginisiasi dan mengelola hubungan dengan mitra eksternal, memimpin strategi komunikasi, memperluas jaringan kerjasama, dan memastikan keberhasilan program kewirausahaan kampus.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="section projects-section">
        <div className="container">
          <div className="section-label">Proyek</div>
          <h2 className="section-title">Portofolio Proyek</h2>
          <div className="projects-grid">
            {projects.map((p) => (
              <div key={p.name} className="project-card" style={{ "--accent": p.color } as React.CSSProperties}>
                <div className="project-accent-bar"></div>
                <div className="project-header">
                  <div>
                    <h3 className="project-name">{p.name}</h3>
                    <p className="project-client">{p.client}</p>
                  </div>
                  <span className="project-period">{p.period}</span>
                </div>
                <p className="project-desc">{p.desc}</p>
                <div className="project-tech">
                  {p.tech.map((t) => (
                    <span key={t} className="tech-badge" style={{ backgroundColor: p.color + "18", color: p.color }}>{t}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="section contact-section">
        <div className="container">
          <div className="section-label">Kontak</div>
          <h2 className="section-title">Mari Terhubung</h2>
          <div className="contact-grid">
            <a href="mailto:rofinb123@gmail.com" className="contact-card">
              <div className="contact-icon">✉️</div>
              <div>
                <p className="contact-label">Email</p>
                <p className="contact-value">rofinb123@gmail.com</p>
              </div>
            </a>
            <a href="tel:08212497759" className="contact-card">
              <div className="contact-icon">📞</div>
              <div>
                <p className="contact-label">Telepon / WhatsApp</p>
                <p className="contact-value">0821-2497-5759</p>
              </div>
            </a>
            <div className="contact-card">
              <div className="contact-icon">📍</div>
              <div>
                <p className="contact-label">Alamat</p>
                <p className="contact-value">Jl. Puyuh Raya Blok E.464</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <p>© 2025 Rofi Nabhan Basil · Dibuat dengan Next.js</p>
      </footer>
    </main>
  );
}