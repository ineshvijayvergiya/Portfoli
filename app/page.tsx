"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ArrowRight, Code2, Palette, Globe, Zap, ExternalLink, Github, Star } from "lucide-react";

const fadeUp = { hidden: { opacity: 0, y: 30 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } } };
const stagger = { show: { transition: { staggerChildren: 0.1 } } };

const companies = ["Google", "Microsoft", "Slack", "GitHub", "Spotify", "Figma"];

const services = [
  { icon: Code2, title: "Web Development", desc: "Building fast, responsive and scalable websites with modern technologies.", color: "#7c5cfc" },
  { icon: Palette, title: "UI/UX Design", desc: "Designing intuitive and beautiful interfaces that provide great user experiences.", color: "#5b8dee" },
  { icon: Globe, title: "Web Applications", desc: "Creating powerful web applications with smooth performance and clean code.", color: "#f472b6" },
  { icon: Zap, title: "API & Backend", desc: "Developing secure and efficient APIs and backend systems for web and mobile.", color: "#34d399" },
];

const projects = [
  { title: "SaaS Dashboard", tags: ["React", "Node"], desc: "A modern analytics dashboard for SaaS platforms.", color: "#7c5cfc", emoji: "📊" },
  { title: "E-Commerce Store", tags: ["Next.js", "Stripe"], desc: "Modern e-commerce platform with seamless checkout.", color: "#5b8dee", emoji: "🛍️" },
  { title: "AI Chat Application", tags: ["OpenAI", "Firebase"], desc: "An AI-powered startup application with real-time chat.", color: "#f472b6", emoji: "🤖" },
  { title: "Portfolio Website", tags: ["Next.js", "Framer"], desc: "Personal portfolio website with stunning animations.", color: "#34d399", emoji: "🎨" },
];

export default function HomePage() {
  return (
    <div style={{ minHeight: "100vh" }}>
      <Navbar />

      {/* Hero */}
      <section style={{ minHeight: "100vh", display: "flex", alignItems: "center", position: "relative", overflow: "hidden", padding: "120px 0 80px" }}>
        {/* Background blobs */}
        <div style={{ position: "absolute", inset: 0, background: "var(--gradient-hero)", zIndex: 0 }} />
        <div className="animate-blob" style={{ position: "absolute", top: "10%", right: "15%", width: 400, height: 400, borderRadius: "50%", background: "rgba(124,92,252,0.15)", filter: "blur(60px)", zIndex: 0 }} />
        <div className="animate-blob animation-delay-2000" style={{ position: "absolute", bottom: "10%", left: "10%", width: 300, height: 300, borderRadius: "50%", background: "rgba(91,141,238,0.15)", filter: "blur(60px)", zIndex: 0 }} />
        <div className="animate-blob animation-delay-4000" style={{ position: "absolute", top: "40%", right: "30%", width: 200, height: 200, borderRadius: "50%", background: "rgba(244,114,182,0.12)", filter: "blur(40px)", zIndex: 0 }} />

        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px", position: "relative", zIndex: 1, width: "100%", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "center" }}>
          <motion.div variants={stagger} initial="hidden" animate="show">
            <motion.div variants={fadeUp} style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(124,92,252,0.1)", border: "1px solid rgba(124,92,252,0.2)", borderRadius: 100, padding: "6px 16px", marginBottom: 24 }}>
              <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#34d399", display: "inline-block" }} className="animate-glow" />
              <span style={{ fontSize: 13, color: "var(--accent-violet)", fontWeight: 500 }}>Available for new projects</span>
            </motion.div>

            <motion.h1 variants={fadeUp} style={{ fontSize: "clamp(40px, 5vw, 68px)", fontWeight: 800, lineHeight: 1.1, marginBottom: 24, letterSpacing: "-2px" }}>
              I Design &amp; Build<br />
              Digital <span className="gradient-text">Experiences</span><br />
              That Inspire.
            </motion.h1>

            <motion.p variants={fadeUp} style={{ fontSize: 17, color: "var(--text-secondary)", lineHeight: 1.7, marginBottom: 36, maxWidth: 480 }}>
              Crafting beautiful, functional and user-friendly websites and web applications that help brands grow and connect with their audiences.
            </motion.p>

            <motion.div variants={fadeUp} style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
              <Link href="/projects" className="btn-primary" style={{ fontSize: 15 }}>
                View My Work <ArrowRight size={16} />
              </Link>
              <a href="/Aaryan_CV.pdf" className="btn-secondary" style={{ fontSize: 15 }}>
                Download CV ↓
              </a>
            </motion.div>

            <motion.p variants={fadeUp} style={{ marginTop: 48, fontSize: 12, color: "var(--text-secondary)", fontWeight: 500, letterSpacing: 1, textTransform: "uppercase", marginBottom: 16 }}>
              Trusted by companies
            </motion.p>
            <motion.div variants={fadeUp} style={{ display: "flex", gap: 20, flexWrap: "wrap", alignItems: "center" }}>
              {companies.map(c => (
                <span key={c} style={{ fontSize: 13, color: "var(--text-secondary)", fontWeight: 600, opacity: 0.6 }}>{c}</span>
              ))}
            </motion.div>
          </motion.div>

          {/* Hero visual */}
          <motion.div initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, delay: 0.3 }} style={{ position: "relative", display: "flex", justifyContent: "center", alignItems: "center" }}>
            <div className="animate-float" style={{ position: "relative" }}>
              {/* Main card */}
              <div style={{ background: "white", borderRadius: 24, padding: 32, boxShadow: "var(--shadow-lg)", width: 300, position: "relative" }}>
                <div style={{ fontSize: 48, marginBottom: 12 }}>Aa</div>
                <div style={{ height: 8, background: "var(--gradient-accent)", borderRadius: 4, marginBottom: 8 }} />
                <div style={{ height: 6, background: "rgba(124,92,252,0.15)", borderRadius: 4, width: "70%" }} />
                <div style={{ marginTop: 20, display: "flex", gap: 8 }}>
                  {["#7c5cfc", "#5b8dee", "#f472b6", "#34d399", "#fb923c"].map(c => (
                    <div key={c} style={{ width: 24, height: 24, borderRadius: "50%", background: c }} />
                  ))}
                </div>
              </div>
              {/* Floating badges */}
              <div style={{ position: "absolute", top: -20, right: -30, background: "white", borderRadius: 16, padding: "10px 16px", boxShadow: "var(--shadow-md)", display: "flex", alignItems: "center", gap: 8 }}>
                <Star size={16} style={{ color: "#fb923c", fill: "#fb923c" }} />
                <span style={{ fontSize: 13, fontWeight: 600 }}>4.9 Rating</span>
              </div>
              <div style={{ position: "absolute", bottom: -15, left: -30, background: "var(--gradient-accent)", borderRadius: 16, padding: "10px 16px", boxShadow: "var(--shadow-md)", color: "white" }}>
                <span style={{ fontSize: 13, fontWeight: 600 }}>25+ Projects ✨</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* What I Do */}
      <section className="section" style={{ background: "var(--bg-card)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px" }}>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} style={{ textAlign: "center", marginBottom: 60 }}>
            <h2 style={{ fontSize: "clamp(32px, 4vw, 48px)", fontWeight: 800, marginBottom: 16 }}>What I Do <span style={{ fontSize: 28 }}>⚡</span></h2>
            <p style={{ color: "var(--text-secondary)", fontSize: 16, maxWidth: 500, margin: "0 auto" }}>I build end-to-end digital solutions that are fast, scalable and visually appealing.</p>
          </motion.div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: 24 }}>
            {services.map((s, i) => (
              <motion.div key={s.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="card-hover" style={{ background: "var(--bg)", borderRadius: "var(--radius-card)", padding: 28, border: "1px solid var(--border)", cursor: "pointer" }}>
                <div style={{ width: 52, height: 52, borderRadius: 14, background: `${s.color}20`, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 20 }}>
                  <s.icon size={24} style={{ color: s.color }} />
                </div>
                <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 10 }}>{s.title}</h3>
                <p style={{ color: "var(--text-secondary)", fontSize: 14, lineHeight: 1.6 }}>{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="section">
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px" }}>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 48, flexWrap: "wrap", gap: 16 }}>
            <div>
              <h2 style={{ fontSize: "clamp(28px, 4vw, 42px)", fontWeight: 800, marginBottom: 8 }}>Featured Projects <span style={{ fontSize: 24 }}>🚀</span></h2>
              <p style={{ color: "var(--text-secondary)" }}>Handpicked projects that showcase my skills and passion.</p>
            </div>
            <Link href="/projects" className="btn-secondary" style={{ fontSize: 14 }}>Explore All Projects <ArrowRight size={14} /></Link>
          </motion.div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 24 }}>
            {projects.map((p, i) => (
              <motion.div key={p.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} style={{ borderRadius: "var(--radius-card)", overflow: "hidden", background: "var(--bg-card)", border: "1px solid var(--border)", boxShadow: "var(--shadow-sm)", position: "relative", cursor: "pointer" }}
                whileHover={{ y: -8, boxShadow: "var(--shadow-lg)" }}>
                {/* Project image area */}
                <div style={{ height: 160, background: `linear-gradient(135deg, ${p.color}20, ${p.color}40)`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 56, position: "relative", overflow: "hidden" }}>
                  <span>{p.emoji}</span>
                  {/* Hover overlay */}
                  <motion.div initial={{ opacity: 0 }} whileHover={{ opacity: 1 }} style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.7)", display: "flex", gap: 12, alignItems: "center", justifyContent: "center" }}>
                    <a href="#" style={{ color: "white", background: "rgba(255,255,255,0.2)", padding: "8px 16px", borderRadius: 10, fontSize: 13, display: "flex", alignItems: "center", gap: 6, textDecoration: "none" }}>
                      <ExternalLink size={14} /> Live
                    </a>
                    <a href="#" style={{ color: "white", background: "rgba(255,255,255,0.2)", padding: "8px 16px", borderRadius: 10, fontSize: 13, display: "flex", alignItems: "center", gap: 6, textDecoration: "none" }}>
                      <Github size={14} /> Code
                    </a>
                  </motion.div>
                </div>
                <div style={{ padding: "20px 24px" }}>
                  <div style={{ display: "flex", gap: 8, marginBottom: 10, flexWrap: "wrap" }}>
                    {p.tags.map(tag => <span key={tag} style={{ fontSize: 11, background: `${p.color}15`, color: p.color, padding: "3px 10px", borderRadius: 100, fontWeight: 600 }}>{tag}</span>)}
                  </div>
                  <h3 style={{ fontWeight: 700, fontSize: 17, marginBottom: 6 }}>{p.title}</h3>
                  <p style={{ color: "var(--text-secondary)", fontSize: 13, lineHeight: 1.5 }}>{p.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: "80px 24px" }}>
        <div style={{ maxWidth: 800, margin: "0 auto" }}>
          <motion.div initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} style={{ background: "var(--gradient-accent)", borderRadius: 28, padding: "60px 48px", textAlign: "center", position: "relative", overflow: "hidden" }}>
            <div style={{ position: "absolute", top: -50, right: -50, width: 200, height: 200, borderRadius: "50%", background: "rgba(255,255,255,0.1)" }} />
            <div style={{ position: "absolute", bottom: -30, left: -30, width: 150, height: 150, borderRadius: "50%", background: "rgba(255,255,255,0.08)" }} />
            <h2 style={{ fontSize: "clamp(28px, 4vw, 44px)", fontWeight: 800, color: "white", marginBottom: 16, position: "relative" }}>
              Let&apos;s Build Something Amazing Together! 🚀
            </h2>
            <p style={{ color: "rgba(255,255,255,0.8)", fontSize: 16, marginBottom: 36, position: "relative" }}>
              I&apos;m currently available for freelance work. If you have a project in mind, let&apos;s make it happen.
            </p>
            <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap", position: "relative" }}>
              <Link href="/contact" style={{ background: "white", color: "var(--accent-violet)", padding: "14px 32px", borderRadius: "var(--radius-btn)", fontWeight: 700, textDecoration: "none", transition: "all 0.2s", display: "inline-flex", alignItems: "center", gap: 8 }}>
                Get In Touch <ArrowRight size={16} />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
