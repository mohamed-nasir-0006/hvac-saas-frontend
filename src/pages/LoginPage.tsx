// src/pages/LoginPage.tsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { loginUser, signupUser } from "../api";

export default function LoginPage() {
  const [isSignup, setIsSignup] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("demo@hvac.com");
  const [password, setPassword] = useState("demo123");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const { setUser } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      let result;
      if (isSignup) {
        result = await signupUser(name, email, password);
      } else {
        result = await loginUser(email, password);
      }
      setUser(result);
      navigate("/dashboard");
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        {/* Logo */}
        <div style={styles.logoSection}>
          <span style={styles.logoIcon}>❄️</span>
          <h1 style={styles.logoText}>HVAC Control</h1>
          <p style={styles.subtitle}>Smart Climate Management System</p>
        </div>

        {/* Toggle Login/Signup */}
        <div style={styles.toggleRow}>
          <button
            style={{ ...styles.toggleBtn, ...(isSignup ? {} : styles.toggleActive) }}
            onClick={() => setIsSignup(false)}
          >
            Login
          </button>
          <button
            style={{ ...styles.toggleBtn, ...(isSignup ? styles.toggleActive : {}) }}
            onClick={() => setIsSignup(true)}
          >
            Sign Up
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} style={styles.form}>
          {isSignup && (
            <div style={styles.inputGroup}>
              <label style={styles.label}>Full Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="John Doe"
                style={styles.input}
                required
              />
            </div>
          )}

          <div style={styles.inputGroup}>
            <label style={styles.label}>Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              style={styles.input}
              required
            />
          </div>

          <div style={styles.inputGroup}>
            <label style={styles.label}>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              style={styles.input}
              required
            />
          </div>

          {error && <p style={styles.error}>{error}</p>}

          <button type="submit" style={styles.submitBtn} disabled={loading}>
            {loading ? "Please wait..." : isSignup ? "Create Account" : "Login"}
          </button>
        </form>

        <p style={styles.demoHint}>
          Demo: demo@hvac.com / demo123
        </p>
      </div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  container: {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "linear-gradient(135deg, #0a0a23 0%, #1a1a3e 50%, #0d1b2a 100%)",
    fontFamily: "'Segoe UI', sans-serif",
  },
  card: {
    background: "rgba(255, 255, 255, 0.05)",
    backdropFilter: "blur(20px)",
    border: "1px solid rgba(255, 255, 255, 0.1)",
    borderRadius: 16,
    padding: "40px 36px",
    width: 380,
    boxShadow: "0 20px 60px rgba(0, 0, 0, 0.5)",
  },
  logoSection: {
    textAlign: "center",
    marginBottom: 28,
  },
  logoIcon: {
    fontSize: 48,
  },
  logoText: {
    color: "#fff",
    fontSize: 24,
    fontWeight: 700,
    margin: "8px 0 4px",
  },
  subtitle: {
    color: "rgba(255,255,255,0.5)",
    fontSize: 13,
    margin: 0,
  },
  toggleRow: {
    display: "flex",
    gap: 0,
    marginBottom: 24,
    background: "rgba(255,255,255,0.05)",
    borderRadius: 8,
    overflow: "hidden",
  },
  toggleBtn: {
    flex: 1,
    padding: "10px 0",
    border: "none",
    background: "transparent",
    color: "rgba(255,255,255,0.5)",
    fontSize: 14,
    fontWeight: 600,
    cursor: "pointer",
    transition: "all 0.2s",
  },
  toggleActive: {
    background: "rgba(0, 150, 255, 0.3)",
    color: "#fff",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: 16,
  },
  inputGroup: {
    display: "flex",
    flexDirection: "column",
    gap: 6,
  },
  label: {
    color: "rgba(255,255,255,0.7)",
    fontSize: 13,
    fontWeight: 500,
  },
  input: {
    padding: "12px 14px",
    borderRadius: 8,
    border: "1px solid rgba(255,255,255,0.15)",
    background: "rgba(255,255,255,0.05)",
    color: "#fff",
    fontSize: 14,
    outline: "none",
    transition: "border 0.2s",
  },
  error: {
    color: "#ff6b6b",
    fontSize: 13,
    margin: 0,
    textAlign: "center",
  },
  submitBtn: {
    padding: "12px 0",
    borderRadius: 8,
    border: "none",
    background: "linear-gradient(135deg, #0096ff, #0066cc)",
    color: "#fff",
    fontSize: 15,
    fontWeight: 600,
    cursor: "pointer",
    marginTop: 4,
    transition: "opacity 0.2s",
  },
  demoHint: {
    color: "rgba(255,255,255,0.3)",
    fontSize: 12,
    textAlign: "center",
    marginTop: 16,
    marginBottom: 0,
  },
};