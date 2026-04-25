"use client";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const skills = [
  { name: "React / Next.js", pct: 95, color: "#7c5cfc" },
  { name: "TypeScript", pct: 88, color: "#5b8dee" },
  { name: "Node.js / Express", pct: 85, color: "#34d399" },
  { name: "UI/UX Design", pct: 90, color: "#f472b6" },
  { name: "Python / AI/ML", pct: 78, color: "#fb923c" },
  { name: "Database (SQL/NoSQL)", pct: 82, color: "#a78bfa" },
];

const stats = [
  { num: "2+", label: "Years Experience" },
  { num: "25+", label: "Happy Clients" },
  { num: "15+", label: "Achievements" },
  { num: "40+", label: "Projects Done" },
];

const timeline = [
  { year: "2024", title: "Senior Full Stack Developer", company: "TechCorp Inc.", desc: "Led development of multiple SaaS products serving 10k+ users." },
  { year: "2023", title: "Frontend Engineer", company: "StartupXYZ", desc: "Built responsive web apps with React, Next.js and modern design systems." },
  { year: "2022", title: "Junior Developer", company: "WebAgency", desc: "Started career building client websites and learning modern frameworks." },
];

export default function AboutPage() {
  return (
    <div style={{ minHeight: "100vh" }}>
      <Navbar />
      <div style={{ paddingTop: 100 }}>
        {/* Header */}
        <div style={{ background: "var(--gradient-hero)", padding: "60px 24px 80px" }}>
          <div style={{ maxWidth: 1200, margin: "0 auto" }}>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <h1 style={{ fontSize: "clamp(36px, 5vw, 60px)", fontWeight: 800, letterSpacing: "-2px", marginBottom: 16 }}>
                About <span className="gradient-text">Me</span>
              </h1>
            </motion.div>
          </div>
        </div>

        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "60px 24px 80px" }}>
          {/* Profile section */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1.5fr", gap: 60, alignItems: "start", marginBottom: 80 }}>
            <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
              {/* Avatar placeholder */}
              <div style={{ width: "100%", aspectRatio: "1", borderRadius: 28, background: "linear-gradient(135deg, #7c5cfc30, #5b8dee30)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 120, border: "3px solid var(--border)", marginBottom: 24 }}>
                👨‍💻
              </div>
              <a href="#" className="btn-primary" style={{ width: "100%", justifyContent: "center", fontSize: 15 }}>
                Download CV ↓
              </a>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.1 }}>
              <p style={{ color: "var(--accent-violet)", fontWeight: 600, marginBottom: 8 }}>Get to know me better</p>
              <h2 style={{ fontSize: 36, fontWeight: 800, marginBottom: 8 }}>I&apos;m Aaryan Verma</h2>
              <p style={{ color: "var(--accent-violet)", fontSize: 15, fontWeight: 600, marginBottom: 20 }}>Full Stack Developer & UI/UX Enthusiast</p>
              <p style={{ color: "var(--text-secondary)", lineHeight: 1.8, marginBottom: 20 }}>
                I&apos;m a passionate developer who loves creating beautiful and functional digital experiences. My journey started with curiosity about how things work on the web, and it has evolved into a full-blown passion for building products that make a difference.
              </p>
              <p style={{ color: "var(--text-secondary)", lineHeight: 1.8, marginBottom: 32 }}>
                When I&apos;m not coding, I&apos;m exploring new design trends, contributing to open-source, or experimenting with the latest AI/ML tools to stay ahead of the curve.
              </p>

              {/* Stats */}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16 }}>
                {stats.map((s, i) => (
                  <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 + i * 0.1 }} style={{ textAlign: "center", background: "var(--bg)", borderRadius: 16, padding: "16px 8px", border: "1px solid var(--border)" }}>
                    <div style={{ fontSize: 24, fontWeight: 800, color: "var(--accent-violet)", fontFamily: "Syne" }}>{s.num}</div>
                    <div style={{ fontSize: 11, color: "var(--text-secondary)", marginTop: 4, lineHeight: 1.3 }}>{s.label}</div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Skills */}
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} style={{ marginBottom: 80 }}>
            <h2 style={{ fontSize: 36, fontWeight: 800, marginBottom: 8 }}>My Skills</h2>
            <p style={{ color: "var(--text-secondary)", marginBottom: 40 }}>Technologies and tools I work with regularly.</p>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
              {skills.map((s, i) => (
                <motion.div key={s.name} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                    <span style={{ fontWeight: 600, fontSize: 14 }}>{s.name}</span>
                    <span style={{ color: s.color, fontWeight: 700, fontSize: 14 }}>{s.pct}%</span>
                  </div>
                  <div style={{ height: 8, background: "var(--border)", borderRadius: 100, overflow: "hidden" }}>
                    <motion.div initial={{ width: 0 }} whileInView={{ width: `${s.pct}%` }} viewport={{ once: true }} transition={{ duration: 1, delay: i * 0.1, ease: "easeOut" }} style={{ height: "100%", background: `linear-gradient(90deg, ${s.color}, ${s.color}99)`, borderRadius: 100 }} />
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Timeline */}
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 style={{ fontSize: 36, fontWeight: 800, marginBottom: 40 }}>Experience</h2>
            <div style={{ position: "relative" }}>
              <div style={{ position: "absolute", left: 20, top: 0, bottom: 0, width: 2, background: "var(--border)" }} />
              {timeline.map((t, i) => (
                <motion.div key={i} initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.15 }} style={{ paddingLeft: 60, marginBottom: 40, position: "relative" }}>
                  <div style={{ position: "absolute", left: 10, top: 4, width: 22, height: 22, borderRadius: "50%", background: "var(--gradient-accent)", border: "3px solid var(--bg)" }} />
                  <div style={{ background: "var(--bg-card)", borderRadius: 16, padding: "20px 24px", border: "1px solid var(--border)", boxShadow: "var(--shadow-sm)" }}>
                    <span style={{ fontSize: 12, color: "var(--accent-violet)", fontWeight: 700, background: "rgba(124,92,252,0.1)", padding: "3px 10px", borderRadius: 100 }}>{t.year}</span>
                    <h3 style={{ fontWeight: 700, fontSize: 18, marginTop: 10, marginBottom: 4 }}>{t.title}</h3>
                    <p style={{ color: "var(--accent-blue)", fontWeight: 600, fontSize: 14, marginBottom: 8 }}>{t.company}</p>
                    <p style={{ color: "var(--text-secondary)", fontSize: 14, lineHeight: 1.6 }}>{t.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
