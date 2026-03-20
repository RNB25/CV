import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Rofi Nabhan Basil – Portfolio",
  description: "Portfolio Rofi Nabhan Basil – Web Developer, AI Engineer, Data Analyst. Lulusan S1 Ilmu Komputer Universitas Pertamina.",
  openGraph: {
    title: "Rofi Nabhan Basil – Portfolio",
    description: "Web Developer | AI Engineer | Data Analyst",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
