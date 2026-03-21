"use client";

import { useState } from "react";
import Link from "next/link";

// ─────────────────────────────────────────────────────────
// DAFTAR DASHBOARD TABLEAU
// Tambah / hapus / edit objek di array ini sesuai kebutuhan
// ─────────────────────────────────────────────────────────
const DASHBOARDS = [
  {
    id: "sales-v1",
    title: "Sales Dashboard V1.0",
    subtitle: "Analisis performa penjualan",
    color: "#3b82f6",
    icon: "💰",
    url: "https://public.tableau.com/views/DashboardSalesV1_0/SalesDashboard",
    tags: ["Sales", "Revenue", "Trend Analysis"],
    desc: "Dashboard analisis performa penjualan yang menampilkan tren revenue, distribusi produk, dan KPI utama bisnis secara interaktif.",
    highlights: [
      "Tren penjualan per periode",
      "Breakdown revenue per kategori",
      "KPI utama & target achievement",
    ],
  },
  {
    id: "british-airways",
    title: "British Airways Review",
    subtitle: "Analisis review penumpang maskapai",
    color: "#8b5cf6",
    icon: "✈️",
    url: "https://public.tableau.com/views/BritishAirways_17697846889940/Dashboard1",
    tags: ["Airline", "Customer Review", "Sentiment"],
    desc: "Analisis ulasan penumpang British Airways untuk mengidentifikasi tren kepuasan, area yang perlu ditingkatkan, dan pola feedback pelanggan.",
    highlights: [
      "Rating rata-rata per rute & tahun",
      "Distribusi sentimen ulasan",
      "Faktor kepuasan penumpang",
    ],
  },
  {
    id: "hr-analytics",
    title: "HR Analytics Dashboard",
    subtitle: "Analisis data sumber daya manusia",
    color: "#10b981",
    icon: "👥",
    url: "https://public.tableau.com/views/HRAnalyticsDashboard_17705638221750/Dashboard1",
    tags: ["HR", "Attrition", "Workforce"],
    desc: "Dashboard analitik HR untuk memantau attrition rate, distribusi karyawan berdasarkan departemen, usia, dan faktor-faktor yang mempengaruhi retensi.",
    highlights: [
      "Attrition rate per departemen",
      "Distribusi usia & jabatan",
      "Faktor risiko turnover karyawan",
    ],
  },
  {
    id: "sales-v2",
    title: "Sales Dashboard V1.2",
    subtitle: "Iterasi lanjutan — work in progress",
    color: "#f59e0b",
    icon: "🚧",
    url: "https://public.tableau.com/views/SalesDashboardV1_2Unfinish/Dashboard1",
    tags: ["Sales", "WIP", "Iteration"],
    desc: "Iterasi pengembangan lanjutan dari Sales Dashboard V1.0 dengan penambahan fitur breakdown regional dan analisis forecasting. Masih dalam pengerjaan.",
    highlights: [
      "Breakdown penjualan per region",
      "Analisis forecasting (WIP)",
      "Komparasi performa antar periode",
    ],
    wip: true,
  },
];

const PROCESSES = [
  {
    step: "01", title: "Business Understanding", icon: "🎯", color: "#3b82f6",
    desc: "Mendefinisikan tujuan analisis, pertanyaan bisnis yang ingin dijawab, serta metrik keberhasilan yang relevan.",
    details: ["Identifikasi masalah bisnis", "Tentukan KPI dan metrik", "Rumuskan hipotesis awal"],
  },
  {
    step: "02", title: "Data Collection", icon: "📥", color: "#8b5cf6",
    desc: "Mengumpulkan data dari berbagai sumber yang relevan, memastikan kelengkapan dan validitas data.",
    details: ["Identifikasi sumber data", "Ekstraksi & import data", "Validasi kelengkapan data"],
  },
  {
    step: "03", title: "Data Cleaning", icon: "🧹", color: "#06b6d4",
    desc: "Membersihkan data dari nilai kosong, duplikat, outlier, dan inkonsistensi format.",
    details: ["Handle missing values", "Hapus duplikat", "Standarisasi format", "Deteksi & tangani outlier"],
  },
  {
    step: "04", title: "Exploratory Data Analysis", icon: "🔍", color: "#10b981",
    desc: "Menjelajahi distribusi data, korelasi antar variabel, dan pola-pola menarik menggunakan statistik deskriptif.",
    details: ["Statistik deskriptif", "Distribusi variabel", "Analisis korelasi", "Visualisasi awal"],
  },
  {
    step: "05", title: "Data Visualization", icon: "📊", color: "#f59e0b",
    desc: "Membuat visualisasi interaktif menggunakan Tableau untuk menyajikan insight kepada stakeholder secara jelas.",
    details: ["Dashboard interaktif", "Chart & grafik", "Storytelling dengan data", "Export & share"],
  },
  {
    step: "06", title: "Insight & Recommendation", icon: "💡", color: "#ec4899",
    desc: "Menarik kesimpulan dari hasil analisis dan merumuskan rekomendasi actionable untuk menyelesaikan masalah bisnis.",
    details: ["Kesimpulan analisis", "Rekomendasi bisnis", "Presentasi hasil", "Dokumentasi"],
  },
];

const TOOLS = [
  { name: "Python", icon: "🐍", desc: "Pandas, NumPy, Matplotlib, Seaborn" },
  { name: "Tableau", icon: "📈", desc: "Dashboard & visualisasi interaktif" },
  { name: "SQL / MySQL", icon: "🗄️", desc: "Query & manajemen database" },
  { name: "Excel", icon: "📊", desc: "Pivot table, formula, chart" },
];

// Konversi URL share Tableau → URL embed yang bersih
function toEmbedUrl(shareUrl: string): string {
  // Ambil bagian path saja, buang semua query params
  try {
    const url = new URL(shareUrl);
    return `https://public.tableau.com${url.pathname}?:embed=yes&:showVizHome=no&:toolbar=yes&:animate_transition=yes`;
  } catch {
    return shareUrl;
  }
}

export default function DataAnalystPage() {
  const [activeTab, setActiveTab] = useState(0);
  const [activeStep, setActiveStep] = useState<number | null>(null);
  const [iframeLoaded, setIframeLoaded] = useState<Record<number, boolean>>({});

  const current = DASHBOARDS[activeTab];

  return (
    <main style={{ background: "var(--bg)", minHeight: "100vh", color: "var(--text)" }}>

      {/* ── NAV ── */}
      <nav className="nav">
        <div className="nav-inner">
          <Link href="/" className="nav-logo" style={{ textDecoration: "none" }}>RNB</Link>
          <div style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
            <Link href="/" className="nav-link" style={{ textDecoration: "none" }}>← Kembali</Link>
            <Link href="/project/data-scientist" className="nav-link" style={{ textDecoration: "none" }}>Data Scientist →</Link>
          </div>
        </div>
      </nav>

      {/* ── HERO ── */}
      <section style={{
        paddingTop: "calc(var(--nav-h) + 4rem)",
        paddingBottom: "4rem",
        background: "radial-gradient(ellipse 80% 50% at 50% 0%, rgba(59,130,246,0.15) 0%, transparent 70%)",
        borderBottom: "1px solid var(--border)",
      }}>
        <div className="container">
          {/* Breadcrumb */}
          <div style={{ display: "flex", alignItems: "center", gap: "0.6rem", marginBottom: "1.2rem" }}>
            {["Home", "Project", "Data Analyst"].map((crumb, i, arr) => (
              <span key={crumb} style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
                {i < arr.length - 1
                  ? <Link href="/" style={{ color: "var(--text-muted)", fontSize: "0.82rem", textDecoration: "none" }}>{crumb}</Link>
                  : <span style={{ color: "var(--blue)", fontSize: "0.82rem" }}>{crumb}</span>
                }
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
            Data Analyst <span style={{ color: "var(--blue)" }}>Portfolio</span>
          </h1>
          <p style={{ color: "var(--text-muted)", maxWidth: 560, marginBottom: "1.5rem", lineHeight: 1.7 }}>
            {DASHBOARDS.length} dashboard interaktif yang mencakup analisis sales, HR, dan customer review — dibangun menggunakan Tableau Public.
          </p>
          <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
            {["Python", "Tableau", "SQL", "Data Visualization", "EDA"].map((tag, i) => {
              const colors = ["var(--blue)", "var(--purple)", "var(--green)", "#f59e0b", "#ec4899"];
              const bgs = ["rgba(59,130,246,0.15)", "rgba(139,92,246,0.15)", "rgba(16,185,129,0.15)", "rgba(245,158,11,0.15)", "rgba(236,72,153,0.15)"];
              const borders = ["rgba(59,130,246,0.25)", "rgba(139,92,246,0.25)", "rgba(16,185,129,0.25)", "rgba(245,158,11,0.25)", "rgba(236,72,153,0.25)"];
              return (
                <span key={tag} style={{ fontSize: "0.8rem", fontWeight: 600, padding: "0.3rem 0.9rem", borderRadius: 20, background: bgs[i], color: colors[i], border: `1px solid ${borders[i]}` }}>
                  {tag}
                </span>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── DASHBOARD TABS ── */}
      <section style={{ padding: "3rem 0" }}>
        <div className="container">
          <div className="section-label">Visualisasi</div>
          <h2 className="section-title">Dashboard Interaktif</h2>

          {/* Tab Buttons */}
          <div style={{
            display: "flex",
            gap: "0.6rem",
            marginBottom: "1.5rem",
            flexWrap: "wrap",
          }}>
            {DASHBOARDS.map((d, i) => (
              <button
                key={d.id}
                onClick={() => {
                  if (i !== activeTab) {
                    setIframeLoaded(prev => ({ ...prev, [i]: false }));
                    setActiveTab(i);
                  }
                }}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.5rem",
                  padding: "0.55rem 1.1rem",
                  borderRadius: 10,
                  border: `1px solid ${activeTab === i ? d.color + "80" : "var(--border)"}`,
                  background: activeTab === i ? d.color + "18" : "var(--surface)",
                  color: activeTab === i ? d.color : "var(--text-muted)",
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: "0.85rem",
                  fontWeight: activeTab === i ? 600 : 400,
                  cursor: "pointer",
                  transition: "all 0.2s",
                  position: "relative",
                }}
              >
                <span>{d.icon}</span>
                <span>{d.title}</span>
                {d.wip && (
                  <span style={{
                    fontSize: "0.6rem",
                    fontWeight: 700,
                    background: "#f59e0b22",
                    color: "#f59e0b",
                    border: "1px solid #f59e0b44",
                    padding: "0.05rem 0.35rem",
                    borderRadius: 4,
                    letterSpacing: "0.05em",
                  }}>WIP</span>
                )}
              </button>
            ))}
          </div>

          {/* Project info card */}
          <div style={{
            background: "var(--surface)",
            borderTop: `1px solid ${current.color}30`,
            borderLeft: `1px solid ${current.color}30`,
            borderRight: `1px solid ${current.color}30`,
            borderBottom: "none",
            borderRadius: "16px 16px 0 0",
            padding: "1.25rem 1.5rem",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            flexWrap: "wrap",
            gap: "1rem",
          }}>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: "0.6rem", marginBottom: "0.3rem", flexWrap: "wrap" }}>
                <span style={{ fontSize: "1.3rem" }}>{current.icon}</span>
                <h3 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: "1.05rem" }}>{current.title}</h3>
                {current.wip && (
                  <span style={{ fontSize: "0.7rem", fontWeight: 700, background: "#f59e0b22", color: "#f59e0b", border: "1px solid #f59e0b44", padding: "0.1rem 0.5rem", borderRadius: 5 }}>
                    WORK IN PROGRESS
                  </span>
                )}
              </div>
              <p style={{ color: "var(--text-muted)", fontSize: "0.85rem", marginBottom: "0.6rem", maxWidth: 560 }}>
                {current.desc}
              </p>
              <div style={{ display: "flex", gap: "0.4rem", flexWrap: "wrap" }}>
                {current.tags.map(tag => (
                  <span key={tag} style={{
                    fontSize: "0.72rem", fontWeight: 600,
                    background: current.color + "18", color: current.color,
                    border: `1px solid ${current.color}30`,
                    padding: "0.15rem 0.55rem", borderRadius: 5,
                  }}>{tag}</span>
                ))}
              </div>
            </div>
            {/* Highlights */}
            <div style={{ display: "flex", flexDirection: "column", gap: "0.3rem", flexShrink: 0 }}>
              {current.highlights.map(h => (
                <div key={h} style={{ display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "0.8rem", color: "var(--text-muted)" }}>
                  <span style={{ width: 6, height: 6, borderRadius: "50%", background: current.color, flexShrink: 0, display: "inline-block" }} />
                  {h}
                </div>
              ))}
            </div>
          </div>

          {/* Iframe container */}
          <div style={{
            background: "var(--surface)",
            border: `1px solid ${current.color}30`,
            borderRadius: "0 0 16px 16px",
            overflow: "hidden",
            position: "relative",
            minHeight: 660,
          }}>
            {/* Browser bar */}
            <div style={{
              background: "var(--surface2)",
              borderBottom: "1px solid var(--border)",
              padding: "0.6rem 1.25rem",
              display: "flex",
              alignItems: "center",
              gap: "0.5rem",
            }}>
              <div style={{ display: "flex", gap: 5 }}>
                <div style={{ width: 11, height: 11, borderRadius: "50%", background: "#ef4444" }} />
                <div style={{ width: 11, height: 11, borderRadius: "50%", background: "#f59e0b" }} />
                <div style={{ width: 11, height: 11, borderRadius: "50%", background: "#10b981" }} />
              </div>
              <span style={{ fontSize: "0.75rem", color: "var(--text-muted)", marginLeft: "0.4rem", flex: 1, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                public.tableau.com · {current.title}
              </span>
              <a
                href={current.url}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  fontSize: "0.72rem", color: current.color, textDecoration: "none",
                  padding: "0.15rem 0.55rem", background: current.color + "18",
                  borderRadius: 5, border: `1px solid ${current.color}30`,
                  whiteSpace: "nowrap", flexShrink: 0,
                }}
              >
                Buka di Tableau ↗
              </a>
            </div>

            {/* Loading indicator */}
            {!iframeLoaded[activeTab] && (
              <div style={{
                position: "absolute",
                top: 44,
                left: 0,
                right: 0,
                bottom: 0,
                background: "var(--surface)",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: "0.75rem",
                zIndex: 1,
              }}>
                <span style={{ fontSize: "2.5rem" }}>{current.icon}</span>
                <p style={{ color: "var(--text-muted)", fontSize: "0.85rem" }}>Memuat dashboard{current.title}…</p>
                <div style={{
                  width: 120, height: 3, background: "var(--surface2)",
                  borderRadius: 3, overflow: "hidden",
                }}>
                  <div style={{
                    height: "100%", background: current.color,
                    borderRadius: 3,
                    animation: "loadbar 1.5s ease-in-out infinite",
                  }} />
                </div>
              </div>
            )}

            <iframe
              key={current.id}
              src={toEmbedUrl(current.url)}
              width="100%"
              height="620"
              style={{ 
                border: "none", 
                display: "block",
              }}
              allowFullScreen
              title={current.title}
              onLoad={() => setIframeLoaded(prev => ({ ...prev, [activeTab]: true }))}
            />
          </div>

          {/* Navigasi antar dashboard */}
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: "1rem", gap: "0.75rem", flexWrap: "wrap" }}>
            <button
              onClick={() => setActiveTab(i => Math.max(0, i - 1))}
              disabled={activeTab === 0}
              style={{
                padding: "0.5rem 1.1rem", borderRadius: 10,
                border: "1px solid var(--border)", background: "var(--surface)",
                color: activeTab === 0 ? "var(--text-muted)" : "var(--text)",
                cursor: activeTab === 0 ? "not-allowed" : "pointer",
                fontSize: "0.85rem", fontFamily: "'DM Sans', sans-serif",
                opacity: activeTab === 0 ? 0.4 : 1,
              }}
            >← Dashboard Sebelumnya</button>
            <span style={{ color: "var(--text-muted)", fontSize: "0.82rem", alignSelf: "center" }}>
              {activeTab + 1} / {DASHBOARDS.length}
            </span>
            <button
              onClick={() => setActiveTab(i => Math.min(DASHBOARDS.length - 1, i + 1))}
              disabled={activeTab === DASHBOARDS.length - 1}
              style={{
                padding: "0.5rem 1.1rem", borderRadius: 10,
                border: "1px solid var(--border)", background: "var(--surface)",
                color: activeTab === DASHBOARDS.length - 1 ? "var(--text-muted)" : "var(--text)",
                cursor: activeTab === DASHBOARDS.length - 1 ? "not-allowed" : "pointer",
                fontSize: "0.85rem", fontFamily: "'DM Sans', sans-serif",
                opacity: activeTab === DASHBOARDS.length - 1 ? 0.4 : 1,
              }}
            >Dashboard Berikutnya →</button>
          </div>
        </div>
      </section>

      {/* ── PROSES ANALISIS ── */}
      <section style={{ background: "var(--bg2)", padding: "3rem 0" }}>
        <div className="container">
          <div className="section-label">Metodologi</div>
          <h2 className="section-title">Proses Analisis Data</h2>
          <p style={{ color: "var(--text-muted)", marginBottom: "2.5rem", maxWidth: 560 }}>
            Setiap project mengikuti alur kerja terstruktur dari pemahaman bisnis hingga rekomendasi akhir.
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "1rem" }}>
            {PROCESSES.map((p, i) => (
              <div
                key={p.step}
                onClick={() => setActiveStep(activeStep === i ? null : i)}
                style={{
                  background: "var(--surface)",
                  border: `1px solid ${activeStep === i ? p.color + "60" : "var(--border)"}`,
                  borderRadius: 16, padding: "1.4rem",
                  cursor: "pointer", transition: "all 0.2s",
                  position: "relative", overflow: "hidden",
                }}
              >
                <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 3, background: p.color, opacity: activeStep === i ? 1 : 0.35, transition: "opacity 0.2s" }} />
                <div style={{ display: "flex", alignItems: "flex-start", gap: "0.75rem" }}>
                  <span style={{ fontSize: "0.7rem", fontWeight: 700, color: p.color, background: p.color + "18", padding: "0.15rem 0.5rem", borderRadius: 5, fontFamily: "'Syne', sans-serif", letterSpacing: "0.05em", flexShrink: 0, marginTop: "0.15rem" }}>
                    {p.step}
                  </span>
                  <div>
                    <p style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: "0.95rem", marginBottom: "0.25rem" }}>{p.icon} {p.title}</p>
                    <p style={{ fontSize: "0.83rem", color: "var(--text-muted)", lineHeight: 1.6 }}>{p.desc}</p>
                  </div>
                </div>
                {activeStep === i && (
                  <div style={{ marginTop: "0.75rem", paddingTop: "0.75rem", borderTop: "1px solid var(--border)", display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
                    {p.details.map(d => (
                      <span key={d} style={{ fontSize: "0.75rem", background: p.color + "18", color: p.color, padding: "0.2rem 0.6rem", borderRadius: 5, fontWeight: 500 }}>{d}</span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
          <p style={{ fontSize: "0.78rem", color: "var(--text-muted)", marginTop: "1rem" }}>💡 Klik kartu untuk melihat detail setiap tahap</p>
        </div>
      </section>

      {/* ── TOOLS ── */}
      <section style={{ padding: "3rem 0" }}>
        <div className="container">
          <div className="section-label">Tools</div>
          <h2 className="section-title">Tools yang Digunakan</h2>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem" }}>
            {TOOLS.map(t => (
              <div key={t.name} style={{
                background: "var(--surface)", border: "1px solid var(--border)",
                borderRadius: 14, padding: "1.1rem 1.4rem",
                display: "flex", alignItems: "center", gap: "0.75rem",
                flex: "1 1 200px", transition: "border-color 0.2s",
              }}>
                <span style={{ fontSize: "1.8rem" }}>{t.icon}</span>
                <div>
                  <p style={{ fontWeight: 600, fontSize: "0.95rem", marginBottom: "0.1rem" }}>{t.name}</p>
                  <p style={{ fontSize: "0.78rem", color: "var(--text-muted)" }}>{t.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section style={{ padding: "4rem 0", background: "var(--bg2)", borderTop: "1px solid var(--border)" }}>
        <div className="container" style={{ textAlign: "center" }}>
          <h3 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: "1.5rem", marginBottom: "0.75rem" }}>
            Tertarik berkolaborasi?
          </h3>
          <p style={{ color: "var(--text-muted)", marginBottom: "1.5rem" }}>
            Saya terbuka untuk diskusi proyek data analyst, freelance, maupun full-time.
          </p>
          <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
            <a href="mailto:rofinb123@gmail.com" className="btn-primary">✉️ Hubungi Saya</a>
            <Link href="/" className="btn-secondary">Lihat Portfolio Lengkap</Link>
          </div>
        </div>
      </section>

      <footer className="footer">
        <p>© 2025 Rofi Nabhan Basil · Data Analyst Portfolio</p>
      </footer>

      <style>{`
        @keyframes loadbar {
          0% { width: 0%; margin-left: 0; }
          50% { width: 70%; margin-left: 15%; }
          100% { width: 0%; margin-left: 100%; }
        }
      `}</style>
    </main>
  );
}
