"use client";

import Link from "next/link";
import { useState, useEffect } from "react";

// ─────────────────────────────────────────────────────────
// DAFTAR PROJECT — tambah objek baru di array ini
// ─────────────────────────────────────────────────────────
const PROJECTS = [
  {
    id: "naive-rag",
    title: "Naive RAG",
    badge: "RAG · LLM",
    color: "#8b5cf6",
    icon: "🔍",
    level: 1,
    levelLabel: "Foundation",
    desc: "RAG sederhana sebagai fondasi pipeline Retrieval-Augmented Generation.",
    longDesc:
      "Implementasi RAG dasar yang mencakup alur end-to-end: load data, chunking dengan overlap, embedding dokumen ke vector database, retrieval konteks relevan, hingga evaluasi hasil menggunakan LLM as a Judge.",
    pipeline: [
      "Load Data",
      "Chunking & Overlap",
      "Embedding",
      "Vector Database",
      "Retrieval",
      "LLM as a Judge",
    ],
    tools: ["Python", "LangChain", "FAISS", "Sentence Transformers", "Google Colab"],
    link: "https://colab.research.google.com/drive/1dIjBMkZ8ugVzoCAktjYSxxzWKTmhcf_L?usp=sharing",
    // screenshot: "/projects/naive-rag.png", // ← uncomment & isi path screenshot
  },
  {
    id: "advanced-rag",
    title: "Advanced RAG",
    badge: "RAG · Reranker · Evaluation",
    color: "#3b82f6",
    icon: "⚡",
    level: 2,
    levelLabel: "Intermediate",
    desc: "RAG dengan reranker, blind evaluation, dan LLM Judge beraturan ketat.",
    longDesc:
      "Dikembangkan dari Naive RAG dengan penambahan pipeline yang lebih robust: load semua PDF, chunking dengan overlap, embedding, vector search (FAISS), cross-encoder reranker, auto-generate dataset QA per file sebagai ground truth, blind evaluation (anonymous), dan LLM Judge dengan aturan ketat untuk mengurangi bias dan hallucination.",
    pipeline: [
      "Load semua PDF",
      "Chunking & Overlap",
      "Embedding",
      "Vector Search (FAISS)",
      "Reranker",
      "Auto-generate QA Dataset",
      "LLM Answer",
      "Ground Truth",
      "Blind Evaluation",
      "LLM Judge",
    ],
    tools: ["Python", "FAISS", "Cross-Encoder", "Sentence Transformers", "LangChain", "Google Colab"],
    link: "https://colab.research.google.com/drive/11B-Pbp9PUauPnzvSpnpXreCpDsacDuKt?usp=sharing",
    // screenshot: "/projects/advanced-rag.png",
  },
  {
    id: "enhanced-rag",
    title: "Enhanced RAG",
    badge: "RAG · Hybrid Retrieval · BM25 · Scalable",
    color: "#10b981",
    icon: "🚀",
    level: 3,
    levelLabel: "Advanced",
    desc: "Pipeline RAG end-to-end dengan hybrid retrieval, semantic chunking, dan arsitektur scalable.",
    longDesc:
      "Pengembangan lanjutan dari Advanced RAG untuk mentransformasikan dokumen PDF menjadi sistem tanya jawab berbasis LLM yang akurat dan kontekstual. Mengimplementasikan hybrid retrieval yang menggabungkan semantic search (embedding) dan keyword retrieval (BM25) untuk meningkatkan coverage pencarian, ditambah cross-encoder reranking untuk memaksimalkan relevansi konteks. Sistem juga menghasilkan dataset QA otomatis dari dokumen sebagai ground truth evaluasi.",
    pipeline: [
      "Document Parsing",
      "Semantic Chunking",
      "Hybrid Retrieval",
      "Semantic Search (Embedding)",
      "Keyword Retrieval (BM25)",
      "Cross-Encoder Reranking",
      "LLM Answer",
      "Auto QA Dataset",
      "Ground Truth Evaluation",
    ],
    tools: ["Python", "Sentence Transformers", "FAISS", "BM25", "Cross-Encoder", "Transformers", "Google Colab"],
    link: "https://colab.research.google.com/drive/1zg1rLHr7b2zAcoeSMrtpAjivrKVjt71e?usp=sharing",
    // screenshot: "/projects/enhanced-rag.png",
  },
  {
    id: "scraping-sentimen-poco",
    title: "Scraping & Analisis Sentimen Review Poco X7 Pro 5G",
    badge: "Web Scraping · NLP · Sentiment Analysis",
    color: "#f59e0b",
    icon: "📱",
    level: "S",
    levelLabel: "Scraping + NLP",
    desc: "Scraping review produk Lazada dengan Selenium, lalu analisis sentimen per aspek (baterai, kamera, kinerja).",
    longDesc:
      "Project end-to-end dua tahap: pertama mengumpulkan link toko dan review produk Poco X7 Pro 5G dari Lazada menggunakan Selenium (undetected_chromedriver) dan BeautifulSoup dengan auto-pagination. Tahap kedua melakukan cleaning data, ekstraksi aspek (baterai, kamera, kinerja), dan analisis sentimen dari 263 review yang berhasil dikumpulkan dari berbagai toko di Lazada.",
    pipeline: [
      "Scraping Link Toko",
      "Selenium + undetected_chromedriver",
      "Auto Pagination",
      "BeautifulSoup Parsing",
      "Ekstraksi Aspek",
      "Data Cleaning",
      "Analisis Sentimen",
      "Export CSV",
    ],
    tools: ["Python", "Selenium", "undetected_chromedriver", "BeautifulSoup", "Pandas", "re"],
    stats: [
      { label: "Total Review", value: "263" },
      { label: "Aspek Dianalisis", value: "3" },
      { label: "Sumber Data", value: "Lazada" },
      { label: "Format Output", value: "CSV" },
    ],
    aspects: [
      { label: "🔋 Baterai", color: "#f59e0b" },
      { label: "📸 Kamera", color: "#3b82f6" },
      { label: "⚡ Kinerja", color: "#10b981" },
    ],
    link: "",
    // screenshot: "/projects/sentimen-poco.png",
  },
  // ── Tambah project baru di bawah sini ──
  // {
  //   id: "project-baru",
  //   title: "Judul Project",
  //   badge: "kategori · tools",
  //   color: "#ec4899",
  //   icon: "🤖",
  //   level: 1,
  //   levelLabel: "Classification",
  //   desc: "Deskripsi singkat satu baris.",
  //   longDesc: "Deskripsi lengkap project...",
  //   pipeline: ["Step 1", "Step 2", "Step 3"],
  //   tools: ["Python", "Scikit-learn"],
  //   link: "https://colab.research.google.com/...",
  //   screenshot: "/projects/nama-file.png",
  // },
];

const SKILLS = [
  { name: "Python", icon: "🐍" },
  { name: "Machine Learning", icon: "🤖" },
  { name: "Deep Learning", icon: "🧠" },
  { name: "NLP / LLM", icon: "💬" },
  { name: "RAG Pipeline", icon: "🔗" },
  { name: "FAISS", icon: "📦" },
  { name: "Sentence Transformers", icon: "🔤" },
  { name: "BM25", icon: "🔍" },
  { name: "Scikit-learn", icon: "⚙️" },
  { name: "TensorFlow / Keras", icon: "⚡" },
  { name: "Pandas / NumPy", icon: "📊" },
  { name: "Google Colab", icon: "☁️" },
  { name: "Selenium", icon: "🌐" },
  { name: "BeautifulSoup", icon: "🍜" },
  { name: "Web Scraping", icon: "🕷️" },
];

export default function DataScientistPage() {
  const [expanded, setExpanded] = useState<string | null>("naive-rag");

  return (
    <main style={{ background: "var(--bg)", minHeight: "100vh", color: "var(--text)" }}>

      {/* ── NAV ── */}
      <nav className="nav">
        <div className="nav-inner">
          <Link href="/" className="nav-logo" style={{ textDecoration: "none" }}>RNB</Link>
          <div style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
            <Link href="/project/data-analyst" className="nav-link" style={{ textDecoration: "none" }}>← Data Analyst</Link>
            <Link href="/" className="nav-link" style={{ textDecoration: "none" }}>Home</Link>
          </div>
        </div>
      </nav>

      {/* ── HERO ── */}
      <section style={{
        paddingTop: "calc(var(--nav-h) + 4rem)",
        paddingBottom: "4rem",
        background: "radial-gradient(ellipse 80% 50% at 50% 0%, rgba(139,92,246,0.15) 0%, transparent 70%)",
        borderBottom: "1px solid var(--border)",
      }}>
        <div className="container">
          {/* Breadcrumb */}
          <div style={{ display: "flex", alignItems: "center", gap: "0.6rem", marginBottom: "1.2rem" }}>
            {["Home", "Project", "Data Scientist"].map((crumb, i, arr) => (
              <span key={crumb} style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
                {i < arr.length - 1
                  ? <Link href="/" style={{ color: "var(--text-muted)", fontSize: "0.82rem", textDecoration: "none" }}>{crumb}</Link>
                  : <span style={{ color: "var(--purple)", fontSize: "0.82rem" }}>{crumb}</span>}
                {i < arr.length - 1 && <span style={{ color: "var(--text-muted)", fontSize: "0.75rem" }}>/</span>}
              </span>
            ))}
          </div>

          <div className="section-label">Portfolio</div>
          <h1 style={{
            fontFamily: "'Syne', sans-serif",
            fontSize: "clamp(2rem, 4vw, 3.5rem)",
            fontWeight: 800,
            letterSpacing: "-0.03em",
            marginBottom: "1rem",
            lineHeight: 1.1,
          }}>
            Data Scientist &<br /><span style={{ color: "var(--purple)" }}>AI Engineer Portfolio</span>
          </h1>
          <p style={{ color: "var(--text-muted)", maxWidth: 580, marginBottom: "1.5rem", lineHeight: 1.7 }}>
            Kumpulan project di bidang Machine Learning, NLP, dan LLM — dengan fokus utama pada pengembangan pipeline <strong style={{ color: "var(--text)" }}>Retrieval-Augmented Generation (RAG)</strong> dari level dasar hingga arsitektur production-ready, <strong style={{ color: "var(--text)" }}>Scrapping, NLP </strong> dan juga <strong style={{ color: "var(--text)" }}>ABSA</strong>.
          </p>
          <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
            {[
              { label: "Python", c: "var(--blue)", bg: "rgba(59,130,246,0.15)", b: "rgba(59,130,246,0.25)" },
              { label: "LLM", c: "var(--purple)", bg: "rgba(139,92,246,0.15)", b: "rgba(139,92,246,0.25)" },
              { label: "RAG Pipeline", c: "var(--green)", bg: "rgba(16,185,129,0.15)", b: "rgba(16,185,129,0.25)" },
              { label: "NLP", c: "#f59e0b", bg: "rgba(245,158,11,0.15)", b: "rgba(245,158,11,0.25)" },
              { label: "Vector Search", c: "#ec4899", bg: "rgba(236,72,153,0.15)", b: "rgba(236,72,153,0.25)" },
            ].map(t => (
              <span key={t.label} style={{ fontSize: "0.8rem", fontWeight: 600, padding: "0.3rem 0.9rem", borderRadius: 20, background: t.bg, color: t.c, border: `1px solid ${t.b}` }}>
                {t.label}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── Kumpulan project BANNER ── */}
      <section
        style={{
          padding: "2.5rem 0",
          background: "var(--bg2)",
          borderBottom: "1px solid var(--border)",
        }}
      >
        <div className="container">
          {/* HEADER + HINT */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "1rem",
            }}
          >
            <p
              style={{
                fontSize: "0.75rem",
                fontWeight: 700,
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                color: "var(--purple)",
              }}
            >
              Kumpulan project seputar ML/Deep Learning dan Scrapping
            </p>

            <span
              style={{
                fontSize: "0.7rem",
                color: "var(--text-muted)",
                display: "flex",
                alignItems: "center",
                gap: "0.3rem",
                opacity: 0.8,
              }}
            >
              geser <span style={{ fontSize: "1rem" }}>→</span>
            </span>
          </div>

          {/* WRAPPER FADE */}
          <div style={{ position: "relative" }}>
            {/* SCROLL AREA */}
            <div
              style={{
                display: "flex",
                overflowX: "auto",
                gap: "0.5rem",
                scrollBehavior: "smooth",
                paddingBottom: "0.5rem",
                scrollbarWidth: "none",
                msOverflowStyle: "none",
              }}
              className="hide-scrollbar"
            >
              {PROJECTS.map((p, i) => (
                <div
                  key={p.id}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    flexShrink: 0,
                  }}
                >
                  <button
                    onClick={() => setExpanded(p.id)}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "0.5rem",
                      padding: "0.6rem 1rem",
                      borderRadius: 10,
                      background:
                        expanded === p.id
                          ? p.color + "20"
                          : "var(--surface)",
                      border: `1px solid ${
                        expanded === p.id
                          ? p.color + "60"
                          : "var(--border)"
                      }`,
                      color:
                        expanded === p.id
                          ? p.color
                          : "var(--text-muted)",
                      cursor: "pointer",
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: "0.85rem",
                      fontWeight: expanded === p.id ? 600 : 400,
                      transition: "all 0.2s",
                      whiteSpace: "nowrap",
                    }}
                  >
                    <span
                      style={{
                        width: 22,
                        height: 22,
                        borderRadius: "50%",
                        background: p.color + "25",
                        color: p.color,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: "0.7rem",
                        fontWeight: 800,
                        flexShrink: 0,
                      }}
                    >
                      {p.level}
                    </span>

                    <span>
                      {p.icon} {p.title}
                    </span>

                    <span
                      style={{
                        fontSize: "0.65rem",
                        fontWeight: 700,
                        background: p.color + "20",
                        color: p.color,
                        border: `1px solid ${p.color}30`,
                        padding: "0.05rem 0.4rem",
                        borderRadius: 4,
                      }}
                    >
                      {p.levelLabel}
                    </span>
                  </button>

                  {i < PROJECTS.length - 1 && (
                    <span
                      style={{
                        color: "var(--text-muted)",
                        fontSize: "1rem",
                        margin: "0 0.25rem",
                      }}
                    >
                      →
                    </span>
                  )}
                </div>
              ))}
            </div>

            {/* FADE EFFECT KANAN */}
            <div
              style={{
                position: "absolute",
                top: 0,
                right: 0,
                width: "60px",
                height: "100%",
                pointerEvents: "none",
                background:
                  "linear-gradient(to right, transparent, var(--bg2))",
              }}
            />
          </div>
        </div>
      </section>



      {/* ── PROJECT CARDS ── */}
      <section style={{ padding: "3rem 0" }}>
        <div className="container">
          <div className="section-label">Projects</div>
          <h2 className="section-title">Detail Project</h2>

          <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
            {PROJECTS.map((p) => {
              const isOpen = expanded === p.id;
              return (
                <div
                  key={p.id}
                  style={{
                    background: "var(--surface)",
                    borderTop: `1px solid ${isOpen ? p.color + "50" : "var(--border)"}`,
                    borderLeft: `1px solid ${isOpen ? p.color + "50" : "var(--border)"}`,
                    borderRight: `1px solid ${isOpen ? p.color + "50" : "var(--border)"}`,
                    borderBottom: `1px solid ${isOpen ? p.color + "50" : "var(--border)"}`,
                    borderRadius: 16,
                    overflow: "hidden",
                    transition: "border-color 0.2s",
                  }}
                >
                  {/* Accent bar */}
                  <div style={{ height: 3, background: p.color, opacity: isOpen ? 1 : 0.3, transition: "opacity 0.2s" }} />

                  {/* Header — klik untuk expand */}
                  <div
                    onClick={() => setExpanded(isOpen ? null : p.id)}
                    style={{
                      padding: "1.25rem 1.5rem",
                      cursor: "pointer",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      gap: "1rem",
                      flexWrap: "wrap",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", flexWrap: "wrap" }}>
                      <span style={{
                        width: 40, height: 40, borderRadius: 10,
                        background: p.color + "20",
                        display: "flex", alignItems: "center", justifyContent: "center",
                        fontSize: "1.3rem", flexShrink: 0,
                      }}>{p.icon}</span>
                      <div>
                        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", flexWrap: "wrap", marginBottom: "0.2rem" }}>
                          <h3 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: "1.05rem" }}>{p.title}</h3>
                          <span style={{
                            fontSize: "0.65rem", fontWeight: 700,
                            background: p.color + "20", color: p.color,
                            border: `1px solid ${p.color}30`,
                            padding: "0.1rem 0.45rem", borderRadius: 5,
                          }}>{p.levelLabel}</span>
                        </div>
                        <p style={{ fontSize: "0.83rem", color: "var(--text-muted)" }}>{p.desc}</p>
                      </div>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", flexShrink: 0 }}>
                      {/* Tool badges preview */}
                      <div style={{ display: "flex", gap: "0.3rem", flexWrap: "wrap", justifyContent: "flex-end" }}>
                        {p.tools.slice(0, 3).map(t => (
                          <span key={t} style={{
                            fontSize: "0.7rem", background: "var(--surface2)",
                            border: "1px solid var(--border)", color: "var(--text-muted)",
                            padding: "0.1rem 0.45rem", borderRadius: 5,
                          }}>{t}</span>
                        ))}
                        {p.tools.length > 3 && (
                          <span style={{ fontSize: "0.7rem", color: "var(--text-muted)" }}>+{p.tools.length - 3}</span>
                        )}
                      </div>
                      <span style={{
                        fontSize: "0.9rem", color: isOpen ? p.color : "var(--text-muted)",
                        transition: "transform 0.2s, color 0.2s",
                        transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
                        display: "inline-block",
                      }}>▾</span>
                    </div>
                  </div>

                  {/* Expanded content */}
                  {isOpen && (
                    <div style={{ borderTop: "1px solid var(--border)", padding: "1.5rem" }}>
                      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2rem" }}>

                        {/* Kiri: deskripsi + pipeline */}
                        <div>
                          <p style={{ color: "var(--text-muted)", fontSize: "0.88rem", lineHeight: 1.75, marginBottom: "1.5rem" }}>
                            {p.longDesc}
                          </p>

                          {/* Stats (jika ada) */}
                          {"stats" in p && p.stats && (
                            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.6rem", marginBottom: "1.5rem" }}>
                              {(p.stats as {label: string; value: string}[]).map(s => (
                                <div key={s.label} style={{
                                  background: p.color + "12",
                                  border: `1px solid ${p.color}25`,
                                  borderRadius: 10, padding: "0.5rem 0.9rem",
                                  textAlign: "center",
                                }}>
                                  <p style={{ fontSize: "1.1rem", fontWeight: 800, fontFamily: "'Syne', sans-serif", color: p.color }}>{s.value}</p>
                                  <p style={{ fontSize: "0.7rem", color: "var(--text-muted)" }}>{s.label}</p>
                                </div>
                              ))}
                            </div>
                          )}

                          {/* Aspek (jika ada) */}
                          {"aspects" in p && p.aspects && (
                            <div style={{ marginBottom: "1.5rem" }}>
                              <p style={{ fontSize: "0.72rem", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: p.color, marginBottom: "0.6rem" }}>
                                Aspek Sentimen
                              </p>
                              <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
                                {(p.aspects as {label: string; color: string}[]).map(a => (
                                  <span key={a.label} style={{
                                    fontSize: "0.82rem", fontWeight: 600,
                                    background: a.color + "18", color: a.color,
                                    border: `1px solid ${a.color}30`,
                                    padding: "0.3rem 0.8rem", borderRadius: 8,
                                  }}>{a.label}</span>
                                ))}
                              </div>
                            </div>
                          )}

                          {/* Pipeline flow */}
                          <p style={{ fontSize: "0.72rem", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: p.color, marginBottom: "0.75rem" }}>
                            Pipeline
                          </p>
                          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.35rem", alignItems: "center" }}>
                            {p.pipeline.map((step, i) => (
                              <span key={step} style={{ display: "flex", alignItems: "center", gap: "0.35rem" }}>
                                <span style={{
                                  fontSize: "0.75rem", fontWeight: 500,
                                  background: p.color + "15", color: p.color,
                                  border: `1px solid ${p.color}25`,
                                  padding: "0.2rem 0.6rem", borderRadius: 6,
                                  whiteSpace: "nowrap",
                                }}>{step}</span>
                                {i < p.pipeline.length - 1 && (
                                  <span style={{ fontSize: "0.7rem", color: "var(--text-muted)" }}>→</span>
                                )}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Kanan: screenshot + tools + link */}
                        <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>

                          {/* Screenshot */}
                          <div>
                            <p style={{ fontSize: "0.72rem", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: p.color, marginBottom: "0.75rem" }}>
                              Hasil / Output
                            </p>
                            {"screenshot" in p && p.screenshot ? (
                              <img
                                src={p.screenshot as string}
                                alt={p.title}
                                style={{ width: "100%", borderRadius: 10, border: "1px solid var(--border)", display: "block" }}
                              />
                            ) : (
                              <div style={{
                                background: "var(--surface2)",
                                border: `1px dashed ${p.color}40`,
                                borderRadius: 10, height: 140,
                                display: "flex", flexDirection: "column",
                                alignItems: "center", justifyContent: "center",
                                gap: "0.4rem", color: "var(--text-muted)",
                              }}>
                                <span style={{ fontSize: "1.5rem" }}>🖼️</span>
                                <p style={{ fontSize: "0.78rem" }}>Screenshot hasil model (Soon!)</p>
                                {/* <p style={{ fontSize: "0.7rem", color: p.color, textAlign: "center", padding: "0 1rem" }}>
                                  Tambah: <code style={{ background: p.color + "15", padding: "0.05rem 0.3rem", borderRadius: 3 }}>
                                    {`screenshot: "/projects/${p.id}.png"`}
                                  </code>
                                </p> */}
                              </div>
                            )}
                          </div>

                          {/* Tools */}
                          <div>
                            <p style={{ fontSize: "0.72rem", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: p.color, marginBottom: "0.75rem" }}>
                              Tools & Library
                            </p>
                            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
                              {p.tools.map(t => (
                                <span key={t} style={{
                                  fontSize: "0.78rem", fontWeight: 500,
                                  background: "var(--surface2)", color: "var(--text)",
                                  border: "1px solid var(--border)",
                                  padding: "0.25rem 0.65rem", borderRadius: 6,
                                }}>{t}</span>
                              ))}
                            </div>
                          </div>

                          {/* Link — hanya tampil jika ada */}
                          {p.link && (
                            <a
                              href={p.link}
                              target="_blank"
                              rel="noopener noreferrer"
                              style={{
                                display: "inline-flex", alignItems: "center", gap: "0.5rem",
                                background: p.color, color: "#fff",
                                padding: "0.6rem 1.2rem", borderRadius: 10,
                                textDecoration: "none", fontSize: "0.85rem", fontWeight: 600,
                                width: "fit-content", transition: "opacity 0.2s",
                              }}
                            >
                              <span>☁️</span> Buka di Google Colab ↗
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── SKILLS ── */}
      <section style={{ padding: "3rem 0", background: "var(--bg2)" }}>
        <div className="container">
          <div className="section-label">Keahlian</div>
          <h2 className="section-title">Tech Stack</h2>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.65rem" }}>
            {SKILLS.map(s => (
              <span key={s.name} style={{
                background: "var(--surface)", border: "1px solid var(--border)",
                color: "var(--text)", fontSize: "0.83rem", fontWeight: 500,
                padding: "0.4rem 0.9rem", borderRadius: 8,
                display: "flex", alignItems: "center", gap: "0.4rem",
                transition: "all 0.2s", cursor: "default",
              }}>
                <span>{s.icon}</span> {s.name}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section style={{ padding: "4rem 0", borderTop: "1px solid var(--border)" }}>
        <div className="container" style={{ textAlign: "center" }}>
          <h3 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: "1.5rem", marginBottom: "0.75rem" }}>
            Tertarik berkolaborasi?
          </h3>
          <p style={{ color: "var(--text-muted)", marginBottom: "1.5rem" }}>
            Saya terbuka untuk diskusi project AI, LLM, RAG pipeline, freelance maupun full-time.
          </p>
          <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
            <a href="mailto:rofinb123@gmail.com" className="btn-primary">✉️ Hubungi Saya</a>
            <Link href="/project/data-analyst" className="btn-secondary">📊 Lihat Data Analyst Portfolio</Link>
            <Link href="/" className="btn-secondary">Kembali ke Home</Link>
          </div>
        </div>
      </section>

      <footer className="footer">
        <p>© 2025 Rofi Nabhan Basil · Data Scientist & AI Engineer Portfolio</p>
      </footer>
    </main>
  );
}
