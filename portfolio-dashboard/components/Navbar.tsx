"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Sun, Moon, Menu, X } from "lucide-react";
import { useTheme } from "./ThemeProvider";

const links = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Projects" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const { theme, toggle } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  // Don't show portfolio navbar on dashboard routes
  if (pathname.startsWith("/dashboard")) return null;

  return (
    <>
      <motion.nav
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 1000,
          padding: scrolled ? "12px 0" : "20px 0",
          transition: "all 0.3s ease",
          backdropFilter: scrolled ? "blur(20px)" : "none",
          background: scrolled ? "rgba(248,247,255,0.85)" : "transparent",
          borderBottom: scrolled ? "1px solid var(--border)" : "none",
        }}
        className="dark:bg-opacity-80"
      >
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <Link href="/" style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 22, color: "var(--accent-violet)", textDecoration: "none", letterSpacing: "-0.5px" }}>
            Aaryan.
          </Link>

          {/* Desktop Nav */}
          <div style={{ display: "flex", alignItems: "center", gap: 32 }} className="hidden md:flex">
            {links.map(link => (
              <Link
                key={link.href}
                href={link.href}
                style={{
                  color: pathname === link.href ? "var(--accent-violet)" : "var(--text-secondary)",
                  textDecoration: "none",
                  fontSize: 14,
                  fontWeight: 500,
                  transition: "color 0.2s",
                  position: "relative",
                }}
              >
                {link.label}
                {pathname === link.href && (
                  <motion.span layoutId="nav-indicator" style={{ position: "absolute", bottom: -4, left: 0, right: 0, height: 2, background: "var(--accent-violet)", borderRadius: 2 }} />
                )}
              </Link>
            ))}
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <button onClick={toggle} style={{ background: "var(--border)", border: "none", cursor: "pointer", padding: "8px", borderRadius: 10, color: "var(--text-primary)", display: "flex", alignItems: "center" }}>
              {theme === "light" ? <Moon size={18} /> : <Sun size={18} />}
            </button>
            <Link href="/contact" className="btn-primary hidden md:inline-flex" style={{ padding: "10px 22px", fontSize: 14 }}>
              Let&apos;s Talk ✨
            </Link>
            <button onClick={() => setMobileOpen(o => !o)} className="md:hidden" style={{ background: "none", border: "none", cursor: "pointer", color: "var(--text-primary)" }}>
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </motion.nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            style={{ position: "fixed", top: 70, left: 16, right: 16, zIndex: 999, background: "var(--bg-card)", borderRadius: 20, padding: 24, boxShadow: "var(--shadow-lg)", border: "1px solid var(--border)" }}
          >
            {links.map(link => (
              <Link key={link.href} href={link.href} onClick={() => setMobileOpen(false)} style={{ display: "block", padding: "14px 0", color: pathname === link.href ? "var(--accent-violet)" : "var(--text-primary)", textDecoration: "none", fontWeight: 500, borderBottom: "1px solid var(--border)" }}>
                {link.label}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
