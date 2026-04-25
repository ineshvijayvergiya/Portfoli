"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ExternalLink, Github } from "lucide-react";

const categories = ["All", "Web", "AI", "Dashboard", "Mobile"];

const allProjects = [
  { id: 1, title: "SaaS Dashboard", category: "Dashboard", tags: ["React", "Node.js", "Recharts"], desc: "A modern analytics dashboard for SaaS platforms with beautiful charts, real-time data, user management and subscription tracking.", color: "#7c5cfc", emoji: "📊", stars: 128 },
  { id: 2, title: "E-Commerce Store", category: "Web", tags: ["Next.js", "Stripe", "MongoDB"], desc: "Modern e-commerce platform with seamless checkout, product management, reviews and order tracking.", color: "#5b8dee", emoji: "🛍️", stars: 89 },
  { id: 3, title: "AI Chat Application", category: "AI", tags: ["OpenAI", "Firebase", "Next.js"], desc: "An AI-powered startup application with real-time chat responses, context memory and beautiful UI.", color: "#f472b6", emoji: "🤖", stars: 203 },
  { id: 4, title: "Portfolio Website", category: "Web", tags: ["Next.js", "Framer Motion"], desc: "Personal portfolio website with stunning animations, dark mode and modern design principles.", color: "#34d399", emoji: "🎨", stars: 67 },
  { id: 5, title: "Task Management App", category: "Web", tags: ["React", "Redux", "Supabase"], desc: "Collaborative task management with real-time updates, drag-and-drop boards and team features.", color: "#fb923c", emoji: "✅", stars: 156 },
  { id: 6, title: "Weather Dashboard", category: "Dashboard", tags: ["React", "Weather API"], desc: "Beautiful weather dashboard with 7-day forecasts, hourly data, maps and location search.", color: "#a78bfa", emoji: "🌤️", stars: 92 },
  { id: 7, title: "AI Image Generator", category: "AI", tags: ["Stable Diffusion", "Python"], desc: "Web interface for AI image generation with prompt engineering tools and gallery management.", color: "#f59e0b", emoji: "🖼️", stars: 445 },
  { id: 8, title: "Fitness Tracker", category: "Mobile", tags: ["React Native", "Expo"], desc: "Mobile fitness app with workout logging, progress charts, nutrition tracking and social features.", color: "#ec4899", emoji: "💪", stars: 78 },
];

export default function ProjectsPage() {
  const [active, setActive] = useState("All");

  const filtered = active === "All" ? allProjects : allProjects.filter(p => p.category === active);

  return (
    <div style={{ minHeight: "100vh" }}>
      <Navbar />
      <div style={{ paddingTop: 100 }}>
        {/* Header */}
        <div style={{ background: "var(--gradient-hero)", padding: "60px 24px 80px" }}>
          <div style={{ maxWidth: 1200, margin: "0 auto" }}>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <p style={{ color: "var(--accent-violet)", fontWeight: 600, marginBottom: 12, fontSize: 14, letterSpacing: 1 }}>MY WORK</p>
              <h1 style={{ fontSize: "clamp(36px, 5vw, 60px)", fontWeight: 800, letterSpacing: "-2px", marginBottom: 16 }}>
                My <span className="gradient-text">Projects</span>
              </h1>
              <p style={{ color: "var(--text-secondary)", fontSize: 17, maxWidth: 500 }}>
                A collection of projects that showcase my skills, creativity and passion for building great digital experiences.
              </p>
            </motion.div>
          </div>
        </div>

        {/* Filter */}
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "40px 24px 0" }}>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 40 }}>
            {categories.map(cat => (
              <button key={cat} onClick={() => setActive(cat)} style={{ padding: "9px 20px", borderRadius: 100, border: "2px solid", cursor: "pointer", fontSize: 14, fontWeight: 600, transition: "all 0.2s", borderColor: active === cat ? "var(--accent-violet)" : "var(--border)", background: active === cat ? "var(--accent-violet)" : "var(--bg-card)", color: active === cat ? "white" : "var(--text-secondary)", fontFamily: "DM Sans, sans-serif" }}>
                {cat}
              </button>
            ))}
          </div>

          <motion.div layout style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 24, paddingBottom: 80 }}>
            <AnimatePresence>
              {filtered.map((p, i) => (
                <motion.div key={p.id} layout initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} transition={{ delay: i * 0.05 }} style={{ borderRadius: "var(--radius-card)", overflow: "hidden", background: "var(--bg-card)", border: "1px solid var(--border)", boxShadow: "var(--shadow-sm)", cursor: "pointer" }} whileHover={{ y: -8, boxShadow: "var(--shadow-lg)" }}>
                  <div style={{ height: 180, background: `linear-gradient(135deg, ${p.color}20, ${p.color}45)`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 64, position: "relative", overflow: "hidden" }}>
                    <span>{p.emoji}</span>
                    <motion.div initial={{ opacity: 0 }} whileHover={{ opacity: 1 }} style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.75)", display: "flex", gap: 12, alignItems: "center", justifyContent: "center" }}>
                      <a href="#" style={{ color: "white", background: "rgba(255,255,255,0.2)", padding: "10px 18px", borderRadius: 10, fontSize: 13, display: "flex", alignItems: "center", gap: 6, textDecoration: "none", backdropFilter: "blur(4px)" }}>
                        <ExternalLink size={14} /> View Live
                      </a>
                      <a href="#" style={{ color: "white", background: "rgba(255,255,255,0.2)", padding: "10px 18px", borderRadius: 10, fontSize: 13, display: "flex", alignItems: "center", gap: 6, textDecoration: "none", backdropFilter: "blur(4px)" }}>
                        <Github size={14} /> Code
                      </a>
                    </motion.div>
                  </div>
                  <div style={{ padding: "20px 24px 24px" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10 }}>
                      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                        {p.tags.slice(0,2).map(t => <span key={t} style={{ fontSize: 11, background: `${p.color}15`, color: p.color, padding: "3px 10px", borderRadius: 100, fontWeight: 600 }}>{t}</span>)}
                      </div>
                      <span style={{ fontSize: 12, color: "var(--text-secondary)", display: "flex", alignItems: "center", gap: 4 }}>⭐ {p.stars}</span>
                    </div>
                    <h3 style={{ fontWeight: 700, fontSize: 18, marginBottom: 8 }}>{p.title}</h3>
                    <p style={{ color: "var(--text-secondary)", fontSize: 13, lineHeight: 1.6 }}>{p.desc}</p>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
