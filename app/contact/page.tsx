"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Mail, Phone, MapPin, Clock, Send, CheckCircle } from "lucide-react";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise(r => setTimeout(r, 1500));
    setLoading(false);
    setSubmitted(true);
  };

  const info = [
    { icon: Mail, label: "Email", value: "hello@aaryanverma.dev", color: "#7c5cfc" },
    { icon: Phone, label: "Phone", value: "+91 98765 43210", color: "#5b8dee" },
    { icon: MapPin, label: "Location", value: "New Delhi, India", color: "#f472b6" },
    { icon: Clock, label: "Availability", value: "Mon–Fri, 9AM–6PM", color: "#34d399" },
  ];

  return (
    <div style={{ minHeight: "100vh" }}>
      <Navbar />
      <div style={{ paddingTop: 100 }}>
        <div style={{ background: "var(--gradient-hero)", padding: "60px 24px 80px" }}>
          <div style={{ maxWidth: 1200, margin: "0 auto" }}>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <h1 style={{ fontSize: "clamp(36px, 5vw, 60px)", fontWeight: 800, letterSpacing: "-2px", marginBottom: 16 }}>
                Let&apos;s <span className="gradient-text">Connect</span>
              </h1>
              <p style={{ color: "var(--text-secondary)", fontSize: 17, maxWidth: 500 }}>
                Have a project in mind or just want to chat? I&apos;d love to hear from you!
              </p>
            </motion.div>
          </div>
        </div>

        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "60px 24px 80px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1.8fr", gap: 60, alignItems: "start" }}>
            {/* Left Info */}
            <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
              <h2 style={{ fontSize: 26, fontWeight: 700, marginBottom: 8 }}>Get in Touch</h2>
              <p style={{ color: "var(--text-secondary)", marginBottom: 36, lineHeight: 1.7 }}>
                I&apos;m always open to discussing new projects, creative ideas or opportunities to be part of your vision.
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                {info.map((item, i) => (
                  <motion.div key={i} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 + i * 0.1 }} style={{ display: "flex", alignItems: "center", gap: 16 }}>
                    <div style={{ width: 48, height: 48, borderRadius: 14, background: `${item.color}15`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                      <item.icon size={20} style={{ color: item.color }} />
                    </div>
                    <div>
                      <div style={{ fontSize: 12, color: "var(--text-secondary)", fontWeight: 500, marginBottom: 2 }}>{item.label}</div>
                      <div style={{ fontWeight: 600, fontSize: 14 }}>{item.value}</div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Form */}
            <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.1 }} style={{ background: "var(--bg-card)", borderRadius: 28, padding: "40px 40px", border: "1px solid var(--border)", boxShadow: "var(--shadow-md)" }}>
              {submitted ? (
                <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} style={{ textAlign: "center", padding: "40px 20px" }}>
                  <CheckCircle size={64} style={{ color: "#34d399", margin: "0 auto 20px" }} />
                  <h3 style={{ fontSize: 24, fontWeight: 700, marginBottom: 12 }}>Message Sent! 🎉</h3>
                  <p style={{ color: "var(--text-secondary)" }}>Thank you for reaching out. I&apos;ll get back to you within 24 hours.</p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 20 }}>
                    <div>
                      <label style={{ fontSize: 13, fontWeight: 600, display: "block", marginBottom: 8 }}>Your Name</label>
                      <input className="input-glow" type="text" placeholder="John Doe" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} required />
                    </div>
                    <div>
                      <label style={{ fontSize: 13, fontWeight: 600, display: "block", marginBottom: 8 }}>Your Email</label>
                      <input className="input-glow" type="email" placeholder="john@example.com" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} required />
                    </div>
                  </div>
                  <div style={{ marginBottom: 20 }}>
                    <label style={{ fontSize: 13, fontWeight: 600, display: "block", marginBottom: 8 }}>Subject</label>
                    <input className="input-glow" type="text" placeholder="Project Inquiry" value={form.subject} onChange={e => setForm(f => ({ ...f, subject: e.target.value }))} required />
                  </div>
                  <div style={{ marginBottom: 28 }}>
                    <label style={{ fontSize: 13, fontWeight: 600, display: "block", marginBottom: 8 }}>Your Message</label>
                    <textarea className="input-glow" rows={5} placeholder="Tell me about your project..." value={form.message} onChange={e => setForm(f => ({ ...f, message: e.target.value }))} required style={{ resize: "vertical" }} />
                  </div>
                  <motion.button type="submit" className="btn-primary" disabled={loading} whileTap={{ scale: 0.97 }} style={{ width: "100%", justifyContent: "center", fontSize: 16, padding: "16px 28px", opacity: loading ? 0.7 : 1 }}>
                    {loading ? "Sending..." : <><Send size={18} /> Send Message</>}
                  </motion.button>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
