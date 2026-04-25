"use client";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Code2, Palette, Globe, Zap, Truck, Cpu, HeadphonesIcon, Star } from "lucide-react";

const services = [
  { icon: Code2, title: "Web Development", desc: "Building fast, responsive and scalable websites with modern technologies including React, Next.js, Node.js and more.", color: "#7c5cfc", features: ["React / Next.js", "Node.js Backend", "REST & GraphQL APIs", "Performance Optimization"] },
  { icon: Palette, title: "UI/UX Design", desc: "Designing intuitive and beautiful interfaces that provide great user experiences and help businesses convert visitors to customers.", color: "#5b8dee", features: ["Figma Design", "Prototyping", "Design Systems", "User Research"] },
  { icon: Globe, title: "Web Applications", desc: "Creating powerful web applications with smooth performance and clean code that scale with your business needs.", color: "#f472b6", features: ["SaaS Platforms", "E-Commerce", "PWAs", "Real-time Apps"] },
  { icon: Zap, title: "API & Backend", desc: "Developing secure and efficient APIs and backend systems for web and mobile applications.", color: "#34d399", features: ["RESTful APIs", "GraphQL", "Authentication", "Database Design"] },
  { icon: Truck, title: "Fast Delivery", desc: "Quick turnaround times without compromising quality. Get your project delivered on schedule, every time.", color: "#fb923c", features: ["Agile Workflow", "Sprint Planning", "Regular Updates", "On-time Delivery"] },
  { icon: Cpu, title: "Clean Code", desc: "Writing maintainable, scalable and well-documented code following industry best practices.", color: "#a78bfa", features: ["TypeScript", "Unit Testing", "Code Reviews", "Documentation"] },
  { icon: HeadphonesIcon, title: "Full Support", desc: "Ongoing support and maintenance for your applications after launch to keep things running smoothly.", color: "#22d3ee", features: ["24/7 Support", "Bug Fixes", "Updates", "Performance Monitoring"] },
  { icon: Star, title: "Client Satisfaction", desc: "Your success is my priority. I work until you're completely satisfied with the results.", color: "#f59e0b", features: ["Unlimited Revisions", "Direct Communication", "Transparent Pricing", "NDA Available"] },
];

export default function ServicesPage() {
  return (
    <div style={{ minHeight: "100vh" }}>
      <Navbar />
      <div style={{ paddingTop: 100 }}>
        <div style={{ background: "var(--gradient-hero)", padding: "60px 24px 80px" }}>
          <div style={{ maxWidth: 1200, margin: "0 auto" }}>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <h1 style={{ fontSize: "clamp(36px, 5vw, 60px)", fontWeight: 800, letterSpacing: "-2px", marginBottom: 16 }}>
                My <span className="gradient-text">Services</span>
              </h1>
              <p style={{ color: "var(--text-secondary)", fontSize: 17, maxWidth: 500 }}>What I can do for you – comprehensive digital solutions to help your business thrive.</p>
            </motion.div>
          </div>
        </div>

        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "60px 24px 80px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 24 }}>
            {services.map((s, i) => (
              <motion.div key={s.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }} className="card-hover" style={{ background: "var(--bg-card)", borderRadius: "var(--radius-card)", padding: 28, border: "1px solid var(--border)", boxShadow: "var(--shadow-sm)", cursor: "pointer" }}>
                <div style={{ width: 56, height: 56, borderRadius: 16, background: `${s.color}15`, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 20 }}>
                  <s.icon size={26} style={{ color: s.color }} />
                </div>
                <h3 style={{ fontSize: 19, fontWeight: 700, marginBottom: 10 }}>{s.title}</h3>
                <p style={{ color: "var(--text-secondary)", fontSize: 14, lineHeight: 1.6, marginBottom: 20 }}>{s.desc}</p>
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  {s.features.map(f => (
                    <div key={f} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13 }}>
                      <span style={{ width: 6, height: 6, borderRadius: "50%", background: s.color, flexShrink: 0 }} />
                      {f}
                    </div>
                  ))}
                </div>
                <button style={{ marginTop: 24, fontSize: 13, color: s.color, fontWeight: 600, background: `${s.color}10`, border: `1px solid ${s.color}30`, borderRadius: 10, padding: "8px 16px", cursor: "pointer", fontFamily: "DM Sans, sans-serif" }}>
                  Learn More →
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
