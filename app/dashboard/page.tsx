"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import {
  LineChart, Line, AreaChart, Area, PieChart, Pie, Cell,
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from "recharts";
import {
  LayoutDashboard, BarChart2, Users, FolderOpen, ShoppingBag,
  FileText, Settings, Bell, Search, ChevronDown, Sun, Moon,
  TrendingUp, TrendingDown, Eye, MousePointer, Zap, Activity,
  Globe, Cookie, Plus, Menu, X
} from "lucide-react";
import Link from "next/link";
import { useTheme } from "@/components/ThemeProvider";

const traffic = [
  { date: "May 01", visitors: 2200, pageViews: 3400 },
  { date: "May 05", visitors: 2800, pageViews: 4100 },
  { date: "May 10", visitors: 3100, pageViews: 5200 },
  { date: "May 15", visitors: 2700, pageViews: 4800 },
  { date: "May 16", visitors: 3600, pageViews: 5800 },
  { date: "May 20", visitors: 3200, pageViews: 5100 },
  { date: "May 25", visitors: 4100, pageViews: 6300 },
  { date: "May 31", visitors: 3800, pageViews: 5900 },
];

const sources = [
  { name: "Organic Search", value: 39.5, color: "#7c5cfc" },
  { name: "Direct", value: 24.5, color: "#5b8dee" },
  { name: "Social Media", value: 18.5, color: "#f472b6" },
  { name: "Referral", value: 12.4, color: "#34d399" },
  { name: "Email", value: 9.7, color: "#fb923c" },
];

const devices = [
  { name: "Desktop", value: 62.5 },
  { name: "Tablet", value: 21.8 },
  { name: "Mobile", value: 15.7 },
];

const recentUsers = [
  { name: "John Doe", location: "New York, USA", device: "Desktop", source: "Google", time: "2 mins ago", flag: "🇺🇸" },
  { name: "Emily Smith", location: "London, UK", device: "Mobile", source: "Instagram", time: "5 mins ago", flag: "🇬🇧" },
  { name: "Michael Lee", location: "New Delhi, India", device: "Desktop", source: "Direct", time: "8 mins ago", flag: "🇮🇳" },
  { name: "Sarah Wilson", location: "Toronto, Canada", device: "Tablet", source: "Facebook", time: "12 mins ago", flag: "🇨🇦" },
  { name: "David Brown", location: "Sydney, Australia", device: "Mobile", source: "Referral", time: "15 mins ago", flag: "🇦🇺" },
];

const topPages = [
  { path: "/", name: "Home Page", views: "12.4k", unique: "8.6k", bounce: "23.5%", avg: "02m 45s" },
  { path: "/projects", name: "Projects", views: "8.7k", unique: "6.1k", bounce: "15.8%", avg: "03m 12s" },
  { path: "/about", name: "About Us", views: "4.9k", unique: "3.2k", bounce: "22.1%", avg: "00m 08s" },
];

const cookies = [
  { name: "_ga", domain: "byteadmin.com", expires: "1 year" },
  { name: "_gid", domain: "byteadmin.com", expires: "1 day" },
  { name: "_fbp", domain: "byteadmin.com", expires: "3 months" },
  { name: "_session", domain: "byteadmin.com", expires: "Session" },
  { name: "_cf_bm", domain: "byteadmin.com", expires: "30 min" },
];

const activity = [
  { icon: Users, text: "New user registered", time: "2 mins ago", color: "#7c5cfc" },
  { icon: FileText, text: "Blog post published", time: "10 mins ago", color: "#34d399" },
  { icon: ShoppingBag, text: "Product updated", time: "1 hour ago", color: "#5b8dee" },
  { icon: FileText, text: "Page created", time: "3 hours ago", color: "#f472b6" },
  { icon: Activity, text: "Backup completed", time: "5 hours ago", color: "#fb923c" },
];

const navItems = [
  { icon: LayoutDashboard, label: "Dashboard", active: true },
  { icon: BarChart2, label: "Analytics" },
  { icon: Users, label: "Users" },
  { icon: FolderOpen, label: "Projects" },
  { icon: ShoppingBag, label: "Orders" },
  { icon: ShoppingBag, label: "Products" },
  { icon: FileText, label: "CMS" },
  { icon: Globe, label: "Pages" },
  { icon: Settings, label: "Settings" },
];

function StatCard({ title, value, change, positive, icon: Icon, color, mini }: any) {
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} whileHover={{ y: -4, boxShadow: "0 12px 40px rgba(0,0,0,0.1)" }}
      style={{ background: "var(--bg-card)", borderRadius: 16, padding: "20px 22px", border: "1px solid var(--border)", boxShadow: "var(--shadow-sm)" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
        <span style={{ fontSize: 12, color: "var(--text-secondary)", fontWeight: 500 }}>{title}</span>
        <div style={{ width: 34, height: 34, borderRadius: 10, background: `${color}15`, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Icon size={16} style={{ color }} />
        </div>
      </div>
      <div style={{ fontSize: 28, fontWeight: 800, marginBottom: 8, fontFamily: "Syne, sans-serif", letterSpacing: "-1px" }}>{value}</div>
      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
        <span style={{ fontSize: 12, color: positive ? "#34d399" : "#ef4444", display: "flex", alignItems: "center", gap: 3, fontWeight: 600 }}>
          {positive ? <TrendingUp size={12} /> : <TrendingDown size={12} />} {change}
        </span>
        <span style={{ fontSize: 11, color: "var(--text-secondary)" }}>vs last month</span>
      </div>
      {mini && (
        <div style={{ marginTop: 12, height: 40 }}>
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={mini} margin={{ top: 0, right: 0, bottom: 0, left: 0 }}>
              <defs>
                <linearGradient id={`grad-${title}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={color} stopOpacity={0.3} />
                  <stop offset="95%" stopColor={color} stopOpacity={0} />
                </linearGradient>
              </defs>
              <Area type="monotone" dataKey="v" stroke={color} strokeWidth={2} fill={`url(#grad-${title})`} dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      )}
    </motion.div>
  );
}

export default function DashboardPage() {
  const { theme, toggle } = useTheme();
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const miniData = (base: number) => Array.from({ length: 7 }, (_, i) => ({ v: base + Math.sin(i) * (base * 0.1) + Math.random() * (base * 0.05) }));

  return (
    <div style={{ display: "flex", height: "100vh", overflow: "hidden", background: "var(--bg)" }}>
      {/* Sidebar */}
      <motion.aside initial={{ x: -240 }} animate={{ x: 0 }} transition={{ duration: 0.4 }}
        style={{ width: sidebarOpen ? 220 : 0, minWidth: sidebarOpen ? 220 : 0, background: "var(--bg-card)", borderRight: "1px solid var(--border)", display: "flex", flexDirection: "column", overflow: "hidden", transition: "width 0.3s, min-width 0.3s", flexShrink: 0 }}>
        <div style={{ padding: "20px 20px 12px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 32, height: 32, borderRadius: 10, background: "var(--gradient-accent)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Zap size={16} style={{ color: "white" }} />
            </div>
            <span style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 18 }}>ByteAdmin</span>
          </div>
        </div>

        <div style={{ padding: "0 12px", flex: 1, overflow: "auto" }}>
          <p style={{ fontSize: 10, color: "var(--text-secondary)", fontWeight: 600, letterSpacing: 1.5, padding: "16px 8px 8px", textTransform: "uppercase" }}>Main</p>
          {navItems.slice(0, 5).map((item, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 10px", borderRadius: 10, cursor: "pointer", marginBottom: 2, background: item.active ? "rgba(124,92,252,0.12)" : "transparent", color: item.active ? "var(--accent-violet)" : "var(--text-secondary)", transition: "all 0.2s" }}
              onMouseEnter={e => { if (!item.active) { (e.currentTarget as HTMLDivElement).style.background = "var(--border)"; } }}
              onMouseLeave={e => { if (!item.active) { (e.currentTarget as HTMLDivElement).style.background = "transparent"; } }}>
              <item.icon size={16} />
              <span style={{ fontSize: 13, fontWeight: item.active ? 600 : 400 }}>{item.label}</span>
            </div>
          ))}

          <p style={{ fontSize: 10, color: "var(--text-secondary)", fontWeight: 600, letterSpacing: 1.5, padding: "16px 8px 8px", textTransform: "uppercase" }}>Content</p>
          {navItems.slice(5).map((item, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 10px", borderRadius: 10, cursor: "pointer", marginBottom: 2, color: "var(--text-secondary)", transition: "all 0.2s" }}
              onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.background = "var(--border)"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.background = "transparent"; }}>
              <item.icon size={16} />
              <span style={{ fontSize: 13 }}>{item.label}</span>
            </div>
          ))}
        </div>

        {/* User */}
        <div style={{ padding: "16px 16px", borderTop: "1px solid var(--border)", display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 36, height: 36, borderRadius: 10, background: "var(--gradient-accent)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16 }}>👨‍💻</div>
          <div>
            <div style={{ fontSize: 13, fontWeight: 600 }}>Aaryan Verma</div>
            <div style={{ fontSize: 11, color: "var(--accent-violet)" }}>Super Admin</div>
          </div>
        </div>
      </motion.aside>

      {/* Main */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
        {/* Top Navbar */}
        <header style={{ background: "var(--bg-card)", borderBottom: "1px solid var(--border)", padding: "0 24px", height: 60, display: "flex", alignItems: "center", justifyContent: "space-between", flexShrink: 0 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <button onClick={() => setSidebarOpen(o => !o)} style={{ background: "none", border: "none", cursor: "pointer", color: "var(--text-secondary)", display: "flex" }}>
              <Menu size={20} />
            </button>
            <h1 style={{ fontFamily: "Syne, sans-serif", fontSize: 18, fontWeight: 700 }}>Dashboard</h1>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, background: "var(--bg)", border: "1px solid var(--border)", borderRadius: 10, padding: "8px 14px", width: 220 }}>
              <Search size={14} style={{ color: "var(--text-secondary)" }} />
              <input placeholder="Search anything..." style={{ background: "none", border: "none", outline: "none", fontSize: 13, color: "var(--text-primary)", width: "100%", fontFamily: "DM Sans, sans-serif" }} />
              <span style={{ fontSize: 11, color: "var(--text-secondary)", background: "var(--border)", padding: "2px 6px", borderRadius: 6 }}>⌘K</span>
            </div>
            <button onClick={toggle} style={{ width: 36, height: 36, borderRadius: 10, background: "var(--bg)", border: "1px solid var(--border)", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--text-secondary)" }}>
              {theme === "light" ? <Moon size={16} /> : <Sun size={16} />}
            </button>
            <button style={{ width: 36, height: 36, borderRadius: 10, background: "var(--bg)", border: "1px solid var(--border)", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--text-secondary)", position: "relative" }}>
              <Bell size={16} />
              <span style={{ position: "absolute", top: 8, right: 8, width: 7, height: 7, borderRadius: "50%", background: "#ef4444", border: "1.5px solid var(--bg-card)" }} />
            </button>
            <div style={{ display: "flex", alignItems: "center", gap: 8, cursor: "pointer" }}>
              <div style={{ width: 34, height: 34, borderRadius: "50%", background: "var(--gradient-accent)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16 }}>👨‍💻</div>
              <ChevronDown size={14} style={{ color: "var(--text-secondary)" }} />
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <main style={{ flex: 1, overflow: "auto", padding: 24 }}>
          {/* Welcome + date */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24, flexWrap: "wrap", gap: 12 }}>
            <div>
              <h2 style={{ fontSize: 24, fontWeight: 800 }}>Welcome back, Aaryan! 👋</h2>
              <p style={{ color: "var(--text-secondary)", fontSize: 13, marginTop: 4 }}>Here&apos;s what&apos;s happening with your website today.</p>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 8, background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 10, padding: "8px 16px", fontSize: 13, color: "var(--text-secondary)" }}>
              📅 May 01 – May 31, 2024
            </div>
          </div>

          {/* Stat Cards */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 16, marginBottom: 24 }}>
            <StatCard title="Visitors" value="25.4K" change="↑ 12.5%" positive icon={Eye} color="#7c5cfc" mini={miniData(2500)} />
            <StatCard title="Page Views" value="68.7K" change="↑ 8.3%" positive icon={MousePointer} color="#5b8dee" mini={miniData(6800)} />
            <StatCard title="Sessions" value="32.1K" change="↑ 15.6%" positive icon={Activity} color="#34d399" mini={miniData(3200)} />
            <StatCard title="Bounce Rate" value="24.3%" change="↓ 4.2%" positive={false} icon={TrendingDown} color="#ef4444" mini={miniData(24)} />
            <StatCard title="Avg. Session" value="03m 24s" change="↑ 6.8%" positive icon={Zap} color="#f472b6" mini={miniData(180)} />
          </div>

          {/* Charts Row */}
          <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 20, marginBottom: 20 }}>
            {/* Traffic Overview */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} style={{ background: "var(--bg-card)", borderRadius: 16, padding: "20px 24px", border: "1px solid var(--border)", boxShadow: "var(--shadow-sm)" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
                <h3 style={{ fontWeight: 700, fontSize: 16 }}>Traffic Overview</h3>
                <select style={{ background: "var(--bg)", border: "1px solid var(--border)", borderRadius: 8, padding: "5px 10px", fontSize: 12, color: "var(--text-secondary)", outline: "none", cursor: "pointer", fontFamily: "DM Sans, sans-serif" }}>
                  <option>This Month</option>
                  <option>Last Month</option>
                </select>
              </div>
              <ResponsiveContainer width="100%" height={220}>
                <AreaChart data={traffic} margin={{ top: 5, right: 5, bottom: 0, left: -20 }}>
                  <defs>
                    <linearGradient id="gradV" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#7c5cfc" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#7c5cfc" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="gradP" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#5b8dee" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#5b8dee" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                  <XAxis dataKey="date" tick={{ fontSize: 11, fill: "var(--text-secondary)" }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: "var(--text-secondary)" }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 12, fontSize: 12 }} />
                  <Legend wrapperStyle={{ fontSize: 12 }} />
                  <Area type="monotone" dataKey="visitors" name="Visitors" stroke="#7c5cfc" strokeWidth={2} fill="url(#gradV)" />
                  <Area type="monotone" dataKey="pageViews" name="Page Views" stroke="#5b8dee" strokeWidth={2} fill="url(#gradP)" />
                </AreaChart>
              </ResponsiveContainer>
            </motion.div>

            {/* Traffic Sources + Realtime */}
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              {/* Realtime */}
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }} style={{ background: "var(--bg-card)", borderRadius: 16, padding: "18px 20px", border: "1px solid var(--border)", boxShadow: "var(--shadow-sm)" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
                  <h3 style={{ fontWeight: 700, fontSize: 15 }}>Realtime Visitors</h3>
                  <span style={{ fontSize: 11, color: "#34d399", background: "rgba(52,211,153,0.15)", padding: "3px 10px", borderRadius: 100, fontWeight: 600, display: "flex", alignItems: "center", gap: 4 }}>
                    <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#34d399", display: "inline-block" }} className="animate-glow" />
                    Live
                  </span>
                </div>
                <div style={{ fontSize: 40, fontWeight: 800, color: "var(--accent-violet)", fontFamily: "Syne" }}>146</div>
                <div style={{ fontSize: 12, color: "var(--text-secondary)", marginBottom: 12 }}>Active on site</div>
                <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                  {["/", "/projects", "/about", "/blog", "/contact"].map((p, i) => (
                    <div key={i} style={{ display: "flex", justifyContent: "space-between", fontSize: 12 }}>
                      <span style={{ color: "var(--accent-violet)", fontFamily: "monospace" }}>{p}</span>
                      <span style={{ color: "var(--text-secondary)" }}>{["New York, USA", "London, UK", "New Delhi, India", "Toronto, Canada", "Sydney, AU"][i]}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>

          {/* Traffic Sources + Device breakdown side by side */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16, marginBottom: 20 }}>
            {/* Top Channels */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} style={{ background: "var(--bg-card)", borderRadius: 16, padding: "20px 22px", border: "1px solid var(--border)" }}>
              <h3 style={{ fontWeight: 700, fontSize: 15, marginBottom: 16 }}>Top Channels</h3>
              <div style={{ display: "flex", justifyContent: "center", marginBottom: 16 }}>
                <PieChart width={140} height={140}>
                  <Pie data={sources} cx={65} cy={65} innerRadius={42} outerRadius={65} paddingAngle={2} dataKey="value">
                    {sources.map((s, i) => <Cell key={i} fill={s.color} />)}
                  </Pie>
                </PieChart>
              </div>
              {sources.map((s, i) => (
                <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <div style={{ width: 8, height: 8, borderRadius: "50%", background: s.color }} />
                    <span style={{ fontSize: 12 }}>{s.name}</span>
                  </div>
                  <span style={{ fontSize: 12, fontWeight: 600 }}>{s.value}%</span>
                </div>
              ))}
            </motion.div>

            {/* Device Breakdown */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }} style={{ background: "var(--bg-card)", borderRadius: 16, padding: "20px 22px", border: "1px solid var(--border)" }}>
              <h3 style={{ fontWeight: 700, fontSize: 15, marginBottom: 16 }}>Device Breakdown</h3>
              <ResponsiveContainer width="100%" height={160}>
                <BarChart data={devices} margin={{ top: 0, right: 0, bottom: 0, left: -20 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                  <XAxis dataKey="name" tick={{ fontSize: 11, fill: "var(--text-secondary)" }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 10, fill: "var(--text-secondary)" }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 10, fontSize: 12 }} />
                  <Bar dataKey="value" radius={[6, 6, 0, 0]}>
                    {devices.map((_, i) => <Cell key={i} fill={["#7c5cfc", "#5b8dee", "#f472b6"][i]} />)}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
              <div style={{ display: "flex", justifyContent: "space-around", marginTop: 8 }}>
                {devices.map((d, i) => (
                  <div key={i} style={{ textAlign: "center" }}>
                    <div style={{ fontSize: 16, fontWeight: 700, color: ["#7c5cfc", "#5b8dee", "#f472b6"][i] }}>{d.value}%</div>
                    <div style={{ fontSize: 11, color: "var(--text-secondary)" }}>{d.name}</div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Recent Activity */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} style={{ background: "var(--bg-card)", borderRadius: 16, padding: "20px 22px", border: "1px solid var(--border)" }}>
              <h3 style={{ fontWeight: 700, fontSize: 15, marginBottom: 16 }}>Recent Activity</h3>
              {activity.map((a, i) => (
                <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 10, marginBottom: 16 }}>
                  <div style={{ width: 32, height: 32, borderRadius: 10, background: `${a.color}15`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <a.icon size={14} style={{ color: a.color }} />
                  </div>
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 500, lineHeight: 1.3 }}>{a.text}</div>
                    <div style={{ fontSize: 11, color: "var(--text-secondary)", marginTop: 2 }}>{a.time}</div>
                  </div>
                </div>
              ))}
              <button style={{ fontSize: 12, color: "var(--accent-violet)", background: "none", border: "none", cursor: "pointer", fontWeight: 600, padding: 0 }}>View All Activity →</button>
            </motion.div>
          </div>

          {/* Tables + more */}
          <div style={{ display: "grid", gridTemplateColumns: "1.5fr 1fr", gap: 20, marginBottom: 20 }}>
            {/* Recent Visitors Table */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45 }} style={{ background: "var(--bg-card)", borderRadius: 16, padding: "20px 24px", border: "1px solid var(--border)" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
                <h3 style={{ fontWeight: 700, fontSize: 15 }}>Recent Visitors</h3>
              </div>
              <table style={{ width: "100%", borderCollapse: "collapse" }}>
                <thead>
                  <tr>
                    {["User", "Location", "Device", "Source", "Time"].map(h => (
                      <th key={h} style={{ fontSize: 11, color: "var(--text-secondary)", fontWeight: 600, textAlign: "left", paddingBottom: 12, letterSpacing: 0.5, textTransform: "uppercase" }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {recentUsers.map((u, i) => (
                    <tr key={i} style={{ borderTop: "1px solid var(--border)" }}>
                      <td style={{ padding: "10px 0", fontSize: 13, fontWeight: 500 }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                          <div style={{ width: 28, height: 28, borderRadius: "50%", background: "var(--gradient-card)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12 }}>
                            {u.name[0]}
                          </div>
                          {u.name}
                        </div>
                      </td>
                      <td style={{ padding: "10px 0", fontSize: 12, color: "var(--text-secondary)" }}>{u.flag} {u.location}</td>
                      <td style={{ padding: "10px 0", fontSize: 12, color: "var(--text-secondary)" }}>{u.device}</td>
                      <td style={{ padding: "10px 0", fontSize: 12, color: "var(--text-secondary)" }}>{u.source}</td>
                      <td style={{ padding: "10px 0", fontSize: 12, color: "var(--text-secondary)" }}>{u.time}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <button style={{ fontSize: 12, color: "var(--accent-violet)", background: "none", border: "none", cursor: "pointer", fontWeight: 600, marginTop: 12 }}>View All Visitors →</button>
            </motion.div>

            {/* Cookies Table */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} style={{ background: "var(--bg-card)", borderRadius: 16, padding: "20px 24px", border: "1px solid var(--border)" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
                <h3 style={{ fontWeight: 700, fontSize: 15 }}>Top Cookies</h3>
                <button style={{ fontSize: 12, color: "var(--accent-violet)", fontWeight: 600, background: "none", border: "none", cursor: "pointer" }}>View All</button>
              </div>
              <table style={{ width: "100%", borderCollapse: "collapse" }}>
                <thead>
                  <tr>
                    {["Cookie Name", "Domain", "Expires"].map(h => (
                      <th key={h} style={{ fontSize: 10, color: "var(--text-secondary)", fontWeight: 600, textAlign: "left", paddingBottom: 10, textTransform: "uppercase", letterSpacing: 0.5 }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {cookies.map((c, i) => (
                    <tr key={i} style={{ borderTop: "1px solid var(--border)" }}>
                      <td style={{ padding: "9px 0", fontSize: 13, fontFamily: "monospace", color: "var(--accent-violet)" }}>{c.name}</td>
                      <td style={{ padding: "9px 0", fontSize: 12, color: "var(--text-secondary)" }}>{c.domain}</td>
                      <td style={{ padding: "9px 0", fontSize: 12, color: "var(--text-secondary)" }}>{c.expires}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </motion.div>
          </div>

          {/* Bottom Row: Top Pages + Quick Content */}
          <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 20 }}>
            {/* Top Pages */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.55 }} style={{ background: "var(--bg-card)", borderRadius: 16, padding: "20px 24px", border: "1px solid var(--border)" }}>
              <h3 style={{ fontWeight: 700, fontSize: 15, marginBottom: 16 }}>Top Pages</h3>
              <table style={{ width: "100%", borderCollapse: "collapse" }}>
                <thead>
                  <tr>
                    {["Page", "Views", "Unique Views", "Bounce Rate", "Avg. Time"].map(h => (
                      <th key={h} style={{ fontSize: 10, color: "var(--text-secondary)", fontWeight: 600, textAlign: "left", paddingBottom: 10, textTransform: "uppercase", letterSpacing: 0.5 }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {topPages.map((p, i) => (
                    <tr key={i} style={{ borderTop: "1px solid var(--border)" }}>
                      <td style={{ padding: "10px 0" }}>
                        <div style={{ fontSize: 12, fontFamily: "monospace", color: "var(--accent-violet)" }}>{p.path}</div>
                        <div style={{ fontSize: 11, color: "var(--text-secondary)" }}>{p.name}</div>
                      </td>
                      <td style={{ padding: "10px 0", fontSize: 13, fontWeight: 600 }}>{p.views}</td>
                      <td style={{ padding: "10px 0", fontSize: 12, color: "var(--text-secondary)" }}>{p.unique}</td>
                      <td style={{ padding: "10px 0", fontSize: 12, color: "var(--text-secondary)" }}>{p.bounce}</td>
                      <td style={{ padding: "10px 0", fontSize: 12, color: "var(--text-secondary)" }}>{p.avg}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </motion.div>

            {/* Quick Content */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }} style={{ background: "var(--bg-card)", borderRadius: 16, padding: "20px 24px", border: "1px solid var(--border)" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
                <h3 style={{ fontWeight: 700, fontSize: 15 }}>Quick Content</h3>
                <button style={{ fontSize: 12, color: "var(--accent-violet)", fontWeight: 600, background: "none", border: "none", cursor: "pointer" }}>View All</button>
              </div>
              {[
                { icon: "📝", label: "Blog Posts", count: 24 },
                { icon: "📄", label: "Pages", count: 16 },
                { icon: "📦", label: "Products", count: 48 },
                { icon: "🖼️", label: "Media Files", count: 156 },
                { icon: "👥", label: "Users", count: "1,243" },
              ].map((item, i) => (
                <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0", borderBottom: i < 4 ? "1px solid var(--border)" : "none" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <span style={{ fontSize: 18 }}>{item.icon}</span>
                    <span style={{ fontSize: 13 }}>{item.label}</span>
                  </div>
                  <span style={{ fontSize: 14, fontWeight: 700, color: "var(--accent-violet)" }}>{item.count}</span>
                </div>
              ))}
              <button className="btn-primary" style={{ width: "100%", justifyContent: "center", fontSize: 13, padding: "12px", marginTop: 16 }}>
                <Plus size={14} /> Add New Content
              </button>
            </motion.div>
          </div>
        </main>
      </div>
    </div>
  );
}
