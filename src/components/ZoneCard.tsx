// src/components/ZoneCard.tsx
import type { Zone } from "../hooks/useZones";

interface ZoneCardProps {
  zone: Zone;
  onTempChange: (zoneId: string, temp: number) => void;
  onModeChange: (zoneId: string, mode: string) => void;
  onStatusChange: (zoneId: string, status: string) => void;
}

const modeIcons: Record<string, string> = {
  cooling: "❄️",
  heating: "🔥",
  auto: "🔄",
  off: "⭕",
  setback: "🌙",
};

const modeColors: Record<string, string> = {
  cooling: "#00b4d8",
  heating: "#e94560",
  auto: "#4cc9f0",
  off: "#666",
  setback: "#9b59b6",
};

export default function ZoneCard({ zone, onTempChange, onModeChange, onStatusChange }: ZoneCardProps) {
  const isOff = zone.status === "off";
  const modes = ["cooling", "heating", "auto", "off"];

  return (
    <div style={{
      ...styles.card,
      opacity: isOff ? 0.5 : 1,
      borderColor: isOff ? "rgba(255,255,255,0.05)" : modeColors[zone.mode] || "rgba(255,255,255,0.1)",
    }}>
      {/* Header */}
      <div style={styles.header}>
        <div>
          <h3 style={styles.zoneName}>{zone.name}</h3>
          <span style={{ ...styles.modeBadge, background: modeColors[zone.mode] }}>
            {modeIcons[zone.mode]} {zone.mode}
          </span>
        </div>
        <button
          style={{ ...styles.powerBtn, background: isOff ? "#333" : "#e94560" }}
          onClick={() => onStatusChange(zone.zone_id, isOff ? "on" : "off")}
        >
          {isOff ? "OFF" : "ON"}
        </button>
      </div>

      {/* Temperature */}
      <div style={styles.tempSection}>
        <button
          style={styles.tempBtn}
          onClick={() => onTempChange(zone.zone_id, zone.target_temperature - 1)}
          disabled={isOff}
        >
          −
        </button>
        <div style={styles.tempDisplay}>
          <span style={styles.tempValue}>{zone.target_temperature}</span>
          <span style={styles.tempUnit}>°{zone.unit}</span>
        </div>
        <button
          style={styles.tempBtn}
          onClick={() => onTempChange(zone.zone_id, zone.target_temperature + 1)}
          disabled={isOff}
        >
          +
        </button>
      </div>

      {/* Humidity */}
      <div style={styles.humidityRow}>
        <span style={styles.humidityLabel}>💧 Humidity</span>
        <span style={styles.humidityValue}>{zone.humidity}%</span>
      </div>

      {/* Mode Selector */}
      <div style={styles.modeRow}>
        {modes.map((m) => (
          <button
            key={m}
            style={{
              ...styles.modeBtn,
              ...(zone.mode === m ? { background: modeColors[m], color: "#fff" } : {}),
            }}
            onClick={() => onModeChange(zone.zone_id, m)}
            disabled={isOff && m !== "off"}
          >
            {modeIcons[m]}
          </button>
        ))}
      </div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  card: {
    background: "rgba(255, 255, 255, 0.05)",
    backdropFilter: "blur(10px)",
    border: "1px solid rgba(255,255,255,0.1)",
    borderRadius: 16,
    padding: 24,
    transition: "all 0.3s",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 20,
  },
  zoneName: {
    color: "#fff",
    fontSize: 18,
    fontWeight: 600,
    margin: "0 0 6px",
  },
  modeBadge: {
    display: "inline-block",
    padding: "3px 10px",
    borderRadius: 12,
    fontSize: 11,
    fontWeight: 600,
    color: "#fff",
    textTransform: "uppercase" as const,
  },
  powerBtn: {
    border: "none",
    borderRadius: 8,
    padding: "6px 14px",
    color: "#fff",
    fontSize: 12,
    fontWeight: 700,
    cursor: "pointer",
    transition: "background 0.2s",
  },
  tempSection: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 20,
    marginBottom: 16,
  },
  tempBtn: {
    width: 40,
    height: 40,
    borderRadius: "50%",
    border: "1px solid rgba(255,255,255,0.2)",
    background: "rgba(255,255,255,0.05)",
    color: "#fff",
    fontSize: 20,
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    transition: "background 0.2s",
  },
  tempDisplay: {
    textAlign: "center",
  },
  tempValue: {
    color: "#fff",
    fontSize: 48,
    fontWeight: 700,
    lineHeight: 1,
  },
  tempUnit: {
    color: "rgba(255,255,255,0.5)",
    fontSize: 20,
    fontWeight: 400,
  },
  humidityRow: {
    display: "flex",
    justifyContent: "space-between",
    padding: "8px 0",
    borderTop: "1px solid rgba(255,255,255,0.05)",
    marginBottom: 12,
  },
  humidityLabel: {
    color: "rgba(255,255,255,0.5)",
    fontSize: 13,
  },
  humidityValue: {
    color: "rgba(255,255,255,0.8)",
    fontSize: 13,
    fontWeight: 600,
  },
  modeRow: {
    display: "flex",
    gap: 8,
    justifyContent: "center",
  },
  modeBtn: {
    width: 40,
    height: 36,
    borderRadius: 8,
    border: "1px solid rgba(255,255,255,0.1)",
    background: "rgba(255,255,255,0.05)",
    color: "rgba(255,255,255,0.6)",
    fontSize: 16,
    cursor: "pointer",
    transition: "all 0.2s",
  },
};