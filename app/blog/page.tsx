"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Clock, ArrowRight } from "lucide-react";

const posts = [
  { id: 1, title: "10 Tips for Writing Clean JavaScript Code", category: "Web Development", date: "Apr 15, 2024", readTime: "5 min read", desc: "Writing clean, maintainable JavaScript is a skill every developer should master. Here are my top 10 tips.", color: "#7c5cfc", emoji: "💻" },
  { id: 2, title: "UI/UX Design Principles Every Developer Should Know", category: "UI/UX Design", date: "Apr 10, 2024", readTime: "7 min read", desc: "Design and development go hand in hand. Learn the core design principles that will make your apps shine.", color: "#5b8dee", emoji: "🎨" },
  { id: 3, title: "How I Built My Developer Portfolio", category: "Career", date: "Apr 5, 2024", readTime: "8 min read", desc: "A behind-the-scenes look at how I planned, designed and built my portfolio website from scratch.", color: "#34d399", emoji: "🚀" },
  { id: 4, title: "Getting Started with AI in Web Development", category: "AI", date: "Mar 28, 2024", readTime: "6 min read", desc: "AI is transforming web development. Here's how you can start integrating AI tools into your workflow.", color: "#f472b6", emoji: "🤖" },
  { id: 5, title: "The Future of Frontend Development in 2024", category: "Web Development", date: "Mar 20, 2024", readTime: "9 min read", desc: "What trends, tools and patterns are shaping the future of frontend development this year?", color: "#fb923c", emoji: "🔮" },
  { id: 6, title: "Mastering Framer Motion Animations", category: "Web Development", date: "Mar 12, 2024", readTime: "10 min read", desc: "Deep dive into Framer Motion to create stunning animations that delight users.", color: "#a78bfa", emoji: "✨" },
];

const cats = ["All", "Web Development", "UI/UX Design", "AI", "Career"];

export default function BlogPage() {
  const [active, setActive] = useState("All");
  const filtered = active === "All" ? posts : posts.filter(p => p.category === active);

  return (
    <div style={{ minHeight: "100vh" }}>
      <Navbar />
      <div style={{ paddingTop: 100 }}>
        <div style={{ background: "var(--gradient-hero)", padding: "60px 24px 80px" }}>
          <div style={{ maxWidth: 1200, margin: "0 auto" }}>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <h1 style={{ fontSize: "clamp(36px, 5vw, 60px)", fontWeight: 800, letterSpacing: "-2px", marginBottom: 16 }}>
                Latest <span className="gradient-text">Articles</span>
              </h1>
              <p style={{ color: "var(--text-secondary)", fontSize: 17, maxWidth: 500 }}>
                Sharing my knowledge and experiences from the world of web development and design.
              </p>
            </motion.div>
          </div>
        </div>

        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "40px 24px 80px" }}>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 40 }}>
            {cats.map(cat => (
              <button key={cat} onClick={() => setActive(cat)} style={{ padding: "8px 18px", borderRadius: 100, border: "2px solid", cursor: "pointer", fontSize: 13, fontWeight: 600, transition: "all 0.2s", borderColor: active === cat ? "var(--accent-violet)" : "var(--border)", background: active === cat ? "var(--accent-violet)" : "var(--bg-card)", color: active === cat ? "white" : "var(--text-secondary)", fontFamily: "DM Sans, sans-serif" }}>
                {cat}
              </button>
            ))}
          </div>

          {/* Featured post */}
          {filtered.length > 0 && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ borderRadius: 24, overflow: "hidden", background: "var(--bg-card)", border: "1px solid var(--border)", marginBottom: 40, display: "grid", gridTemplateColumns: "1fr 1.5fr" }} whileHover={{ boxShadow: "var(--shadow-lg)" }}>
              <div style={{ background: `linear-gradient(135deg, ${filtered[0].color}20, ${filtered[0].color}40)`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 80, minHeight: 240 }}>
                {filtered[0].emoji}
              </div>
              <div style={{ padding: "36px 40px" }}>
                <span style={{ fontSize: 12, color: filtered[0].color, background: `${filtered[0].color}15`, padding: "4px 12px", borderRadius: 100, fontWeight: 600 }}>{filtered[0].category}</span>
                <h2 style={{ fontSize: 26, fontWeight: 800, marginTop: 16, marginBottom: 12, lineHeight: 1.3 }}>{filtered[0].title}</h2>
                <p style={{ color: "var(--text-secondary)", lineHeight: 1.7, marginBottom: 20 }}>{filtered[0].desc}</p>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontSize: 13, color: "var(--text-secondary)", display: "flex", alignItems: "center", gap: 6 }}>
                    <Clock size={14} /> {filtered[0].readTime} · {filtered[0].date}
                  </span>
                  <Link href="#" className="btn-primary" style={{ padding: "8px 18px", fontSize: 13 }}>Read More <ArrowRight size={13} /></Link>
                </div>
              </div>
            </motion.div>
          )}

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 24 }}>
            {filtered.slice(1).map((p, i) => (
              <motion.div key={p.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }} style={{ borderRadius: 20, overflow: "hidden", background: "var(--bg-card)", border: "1px solid var(--border)", boxShadow: "var(--shadow-sm)", cursor: "pointer" }} whileHover={{ y: -6, boxShadow: "var(--shadow-lg)" }}>
                <div style={{ height: 140, background: `linear-gradient(135deg, ${p.color}20, ${p.color}40)`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 56 }}>
                  {p.emoji}
                </div>
                <div style={{ padding: "20px 24px" }}>
                  <span style={{ fontSize: 11, color: p.color, background: `${p.color}15`, padding: "3px 10px", borderRadius: 100, fontWeight: 600 }}>{p.category}</span>
                  <h3 style={{ fontWeight: 700, fontSize: 16, marginTop: 12, marginBottom: 8, lineHeight: 1.4 }}>{p.title}</h3>
                  <p style={{ color: "var(--text-secondary)", fontSize: 13, lineHeight: 1.6, marginBottom: 16 }}>{p.desc}</p>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ fontSize: 12, color: "var(--text-secondary)", display: "flex", alignItems: "center", gap: 4 }}>
                      <Clock size={12} /> {p.readTime}
                    </span>
                    <span style={{ fontSize: 12, color: "var(--text-secondary)" }}>{p.date}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
