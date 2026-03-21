"use client";

import Link from "next/link";
import { useState, useEffect } from "react";

// Topik yang sedang dipersiapkan — ubah sesuai project kamu
const topics = [
  { icon: "🤖", label: "Machine Learning" },
  { icon: "🧠", label: "Deep Learning" },
  { icon: "📊", label: "Predictive Modeling" },
  { icon: "🔍", label: "Feature Engineering" },
  { icon: "🐍", label: "Python / Scikit-learn" },
  { icon: "⚡", label: "TensorFlow / Keras" },
];

export default function DataScientistPage() {
  const [dots, setDots] = useState(".");

  useEffect(() => {
    const interval = setInterval(() => {
      setDots((d) => (d.length >= 3 ? "." : d + "."));
    }, 500);
    return () => clearInterval(interval);
  }, []);

  return (
    <main style={{ background: "var(--bg)", minHeight: "100vh", color: "var(--text)" }}>
      {/* NAV */}
      <nav className="nav">
        <div className="nav-inner">
          <Link href="/" className="nav-logo" style={{ textDecoration: "none" }}>
            RNB
          </Link>
          <div style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
            <Link href="/project/data-analyst" className="nav-link" style={{ textDecoration: "none" }}>
              ← Data Analyst
            </Link>
            <Link href="/" className="nav-link" style={{ textDecoration: "none" }}>
              Home
            </Link>
          </div>
        </div>
      </nav>

      {/* BREADCRUMB */}
      <div style={{ paddingTop: "calc(var(--nav-h) + 1.5rem)", paddingBottom: "0.5rem" }}>
        <div className="container">
          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
            <Link href="/" style={{ color: "var(--text-muted)", fontSize: "0.85rem", textDecoration: "none" }}>Home</Link>
            <span style={{ color: "var(--text-muted)" }}>/</span>
            <Link href="/" style={{ color: "var(--text-muted)", fontSize: "0.85rem", textDecoration: "none" }}>Project</Link>
            <span style={{ color: "var(--text-muted)" }}>/</span>
            <span style={{ color: "var(--purple)", fontSize: "0.85rem" }}>Data Scientist</span>
          </div>
        </div>
      </div>

      {/* COMING SOON HERO */}
      <section
        style={{
          minHeight: "85vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Background */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "radial-gradient(ellipse 70% 60% at 50% 40%, rgba(139,92,246,0.14) 0%, transparent 65%), radial-gradient(ellipse 40% 40% at 20% 70%, rgba(59,130,246,0.08) 0%, transparent 60%)",
          }}
        />

        {/* Floating particles */}
        <div style={{ position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none" }}>
          {[...Array(12)].map((_, i) => (
            <div
              key={i}
              style={{
                position: "absolute",
                width: i % 3 === 0 ? 6 : 4,
                height: i % 3 === 0 ? 6 : 4,
                borderRadius: "50%",
                background: i % 2 === 0 ? "rgba(139,92,246,0.5)" : "rgba(59,130,246,0.4)",
                left: `${8 + i * 7.5}%`,
                top: `${15 + ((i * 37) % 70)}%`,
                animation: `float${i % 3} ${3 + (i % 3)}s ease-in-out infinite`,
                animationDelay: `${i * 0.3}s`,
              }}
            />
          ))}
        </div>

        <div className="container" style={{ position: "relative", zIndex: 1, textAlign: "center" }}>
          {/* Status badge */}
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.5rem",
              background: "rgba(139,92,246,0.12)",
              border: "1px solid rgba(139,92,246,0.3)",
              color: "var(--purple)",
              padding: "0.4rem 1rem",
              borderRadius: 20,
              fontSize: "0.8rem",
              fontWeight: 600,
              marginBottom: "2rem",
            }}
          >
            <span
              style={{
                width: 8,
                height: 8,
                borderRadius: "50%",
                background: "var(--purple)",
                animation: "pulse 2s infinite",
                display: "inline-block",
              }}
            />
            Sedang Dipersiapkan{dots}
          </div>

          {/* Title */}
          <h1
            style={{
              fontFamily: "'Syne', sans-serif",
              fontWeight: 800,
              fontSize: "clamp(2.5rem, 6vw, 5rem)",
              letterSpacing: "-0.04em",
              lineHeight: 1.05,
              marginBottom: "1.25rem",
            }}
          >
            Data Scientist
            <br />
            <span style={{ color: "var(--purple)" }}>Portfolio</span>
          </h1>

          <p
            style={{
              color: "var(--text-muted)",
              fontSize: "1.05rem",
              maxWidth: 500,
              margin: "0 auto 2.5rem",
              lineHeight: 1.7,
            }}
          >
            Halaman ini sedang dalam pengerjaan. Saya sedang menyiapkan project-project di bidang Machine Learning, Deep Learning, dan Data Science.
          </p>

          {/* Topics */}
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "0.6rem",
              justifyContent: "center",
              marginBottom: "3rem",
            }}
          >
            {topics.map((t) => (
              <span
                key={t.label}
                style={{
                  background: "rgba(139,92,246,0.12)",
                  border: "1px solid rgba(139,92,246,0.2)",
                  color: "var(--purple)",
                  padding: "0.35rem 0.9rem",
                  borderRadius: 20,
                  fontSize: "0.82rem",
                  fontWeight: 500,
                }}
              >
                {t.icon} {t.label}
              </span>
            ))}
          </div>

          {/* CTA Buttons */}
          <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/project/data-analyst" className="btn-primary">
              📊 Lihat Data Analyst Portfolio
            </Link>
            <Link href="/" className="btn-secondary">
              Kembali ke Home
            </Link>
          </div>

          {/* Google Sheets link */}
          <div style={{ marginTop: "2rem" }}>
            <p style={{ fontSize: "0.82rem", color: "var(--text-muted)", marginBottom: "0.5rem" }}>
              Sementara, lihat di Google Sheets:
            </p>
            <a
              href="https://docs.google.com/spreadsheets/d/1ugL7aW_zgLCKNAqkcgLUn58mUPqEsuujgErIHt9mG2g/edit?gid=550799404#gid=550799404"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                color: "var(--purple)",
                fontSize: "0.85rem",
                textDecoration: "none",
                borderBottom: "1px solid rgba(139,92,246,0.3)",
                paddingBottom: 2,
              }}
            >
              🔬 Buka Data Scientist Portfolio ↗
            </a>
          </div>
        </div>
      </section>

      <footer className="footer">
        <p>© 2025 Rofi Nabhan Basil · Data Scientist Portfolio — Coming Soon</p>
      </footer>

      <style>{`
        @keyframes float0 { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-14px)} }
        @keyframes float1 { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-9px)} }
        @keyframes float2 { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-20px)} }
      `}</style>
    </main>
  );
}
