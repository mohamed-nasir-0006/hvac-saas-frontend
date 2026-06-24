// src/components/ChatWidget.tsx

interface ChatWidgetProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ChatWidget({ isOpen, onClose }: ChatWidgetProps) {
  if (!isOpen) return null;

  return (
    <div style={styles.overlay}>
      <div style={styles.panel}>
        {/* Header */}
        <div style={styles.header}>
          <div style={styles.headerLeft}>
            <span style={{ fontSize: 20 }}>💬</span>
            <h3 style={styles.title}>HVAC Assistant</h3>
          </div>
          <button style={styles.closeBtn} onClick={onClose}>✕</button>
        </div>

        {/* Chat iframe */}
        <iframe
          src="http://localhost:5173"
          style={styles.iframe}
          title="HVAC Chat"
        />
      </div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  overlay: {
    position: "fixed",
    top: 0,
    right: 0,
    bottom: 0,
    width: 420,
    zIndex: 1000,
    animation: "slideIn 0.3s ease-out",
  },
  panel: {
    height: "100%",
    display: "flex",
    flexDirection: "column",
    background: "rgba(10, 10, 35, 0.95)",
    backdropFilter: "blur(20px)",
    borderLeft: "1px solid rgba(255,255,255,0.1)",
    boxShadow: "-10px 0 40px rgba(0,0,0,0.5)",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "16px 20px",
    borderBottom: "1px solid rgba(255,255,255,0.1)",
  },
  headerLeft: {
    display: "flex",
    alignItems: "center",
    gap: 10,
  },
  title: {
    color: "#fff",
    fontSize: 16,
    fontWeight: 600,
    margin: 0,
  },
  closeBtn: {
    background: "rgba(255,255,255,0.1)",
    border: "none",
    color: "#fff",
    width: 32,
    height: 32,
    borderRadius: 8,
    fontSize: 14,
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  iframe: {
    flex: 1,
    border: "none",
    width: "100%",
    background: "transparent",
  },
};