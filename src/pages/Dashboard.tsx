// src/pages/Dashboard.tsx
import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useZones } from "../hooks/useZones";
import ZoneCard from "../components/ZoneCard";
import ChatWidget from "../components/ChatWidget";

export default function Dashboard() {
  const { user, logout } = useAuth();
  const { zones, loading, setTemperature, setMode, setZoneStatus } = useZones();
  const [chatOpen, setChatOpen] = useState(false);

  if (loading) {
    return (
      <div style={styles.loadingContainer}>
        <p style={styles.loadingText}>Loading zones...</p>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      {/* Header */}
      <header style={styles.header}>
        <div style={styles.headerLeft}>
          <span style={{ fontSize: 28 }}>❄️</span>
          <div>
            <h1 style={styles.headerTitle}>HVAC Control</h1>
            <p style={styles.headerSubtitle}>Smart Climate Management</p>
          </div>
        </div>
        <div style={styles.headerRight}>
          <span style={styles.userName}>👤 {user?.name}</span>
          <button style={styles.logoutBtn} onClick={logout}>Logout</button>
        </div>
      </header>

      {/* Zone Grid */}
      <main style={styles.main}>
        <div style={styles.grid}>
          {zones.map((zone) => (
            <ZoneCard
              key={zone.zone_id}
              zone={zone}
              onTempChange={setTemperature}
              onModeChange={setMode}
              onStatusChange={setZoneStatus}
            />
          ))}
        </div>
      </main>

      {/* Chat FAB (Floating Action Button) */}
      <button
        style={styles.chatFab}
        onClick={() => setChatOpen(!chatOpen)}
      >
        {chatOpen ? "✕" : "💬"}
      </button>

      {/* Chat Side Panel */}
      <ChatWidget isOpen={chatOpen} onClose={() => setChatOpen(false)} />
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  container: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #0a0a23 0%, #1a1a3e 50%, #0d1b2a 100%)",
    fontFamily: "'Segoe UI', sans-serif",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "20px 40px",
    borderBottom: "1px solid rgba(255,255,255,0.05)",
  },
  headerLeft: {
    display: "flex",
    alignItems: "center",
    gap: 14,
  },
  headerTitle: {
    color: "#fff",
    fontSize: 22,
    fontWeight: 700,
    margin: 0,
  },
  headerSubtitle: {
    color: "rgba(255,255,255,0.4)",
    fontSize: 12,
    margin: 0,
  },
  headerRight: {
    display: "flex",
    alignItems: "center",
    gap: 16,
  },
  userName: {
    color: "rgba(255,255,255,0.7)",
    fontSize: 14,
  },
  logoutBtn: {
    padding: "8px 16px",
    borderRadius: 8,
    border: "1px solid rgba(255,255,255,0.15)",
    background: "transparent",
    color: "rgba(255,255,255,0.7)",
    fontSize: 13,
    cursor: "pointer",
    transition: "all 0.2s",
  },
  main: {
    padding: "30px 40px",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
    gap: 24,
  },
  loadingContainer: {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "linear-gradient(135deg, #0a0a23 0%, #1a1a3e 50%, #0d1b2a 100%)",
  },
  loadingText: {
    color: "rgba(255,255,255,0.5)",
    fontSize: 16,
  },
  chatFab: {
    position: "fixed",
    bottom: 30,
    right: 30,
    width: 56,
    height: 56,
    borderRadius: "50%",
    border: "none",
    background: "linear-gradient(135deg, #0096ff, #0066cc)",
    color: "#fff",
    fontSize: 24,
    cursor: "pointer",
    boxShadow: "0 4px 20px rgba(0, 150, 255, 0.4)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 999,
    transition: "transform 0.2s",
  },
};