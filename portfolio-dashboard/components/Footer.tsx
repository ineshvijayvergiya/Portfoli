"use client";
import Link from "next/link";
import { Github, Linkedin, Twitter, Instagram } from "lucide-react";

export default function Footer() {
  return (
    <footer style={{ background: "var(--bg-card)", borderTop: "1px solid var(--border)", padding: "48px 0 32px" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px" }}>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 24 }}>
          <div>
            <Link href="/" style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 24, color: "var(--accent-violet)", textDecoration: "none" }}>Aaryan.</Link>
            <p style={{ color: "var(--text-secondary)", fontSize: 14, marginTop: 6 }}>Full Stack Developer & UI/UX Designer</p>
          </div>
          <div style={{ display: "flex", gap: 16 }}>
            {[{ icon: Github, href: "#" }, { icon: Linkedin, href: "#" }, { icon: Twitter, href: "#" }, { icon: Instagram, href: "#" }].map(({ icon: Icon, href }, i) => (
              <a key={i} href={href} style={{ width: 40, height: 40, borderRadius: 10, background: "var(--bg)", border: "1px solid var(--border)", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--text-secondary)", transition: "all 0.2s", textDecoration: "none" }}
                onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.color = "var(--accent-violet)"; (e.currentTarget as HTMLAnchorElement).style.borderColor = "var(--accent-violet)"; }}
                onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.color = "var(--text-secondary)"; (e.currentTarget as HTMLAnchorElement).style.borderColor = "var(--border)"; }}>
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>
        <div style={{ marginTop: 32, paddingTop: 24, borderTop: "1px solid var(--border)", textAlign: "center", color: "var(--text-secondary)", fontSize: 13 }}>
          © 2024 Aaryan Verma. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
