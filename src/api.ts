// src/api.ts
const SAAS_API = "http://localhost:8001";

// ==================== Auth ====================

export async function loginUser(email: string, password: string) {
  const res = await fetch(`${SAAS_API}/api/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });

  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.detail || "Login failed");
  }

  return res.json();
}

export async function signupUser(name: string, email: string, password: string) {
  const res = await fetch(`${SAAS_API}/api/auth/signup`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email, password }),
  });

  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.detail || "Signup failed");
  }

  return res.json();
}

// ==================== Zones ====================

export async function fetchZones() {
  const res = await fetch(`${SAAS_API}/api/zones`);
  return res.json();
}

export async function fetchZone(zoneId: string) {
  const res = await fetch(`${SAAS_API}/api/zones/${zoneId}`);
  return res.json();
}

export async function updateTemperature(zoneId: string, temperature: number, changedBy: string = "manual") {
  const res = await fetch(`${SAAS_API}/api/zones/${zoneId}/temperature`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ temperature, changed_by: changedBy }),
  });
  return res.json();
}

export async function updateMode(zoneId: string, mode: string, changedBy: string = "manual") {
  const res = await fetch(`${SAAS_API}/api/zones/${zoneId}/mode`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ mode, changed_by: changedBy }),
  });
  return res.json();
}

export async function updateStatus(zoneId: string, status: string, changedBy: string = "manual") {
  const res = await fetch(`${SAAS_API}/api/zones/${zoneId}/status`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ status, changed_by: changedBy }),
  });
  return res.json();
}

export async function fetchZoneLogs(zoneId: string) {
  const res = await fetch(`${SAAS_API}/api/zones/${zoneId}/logs`);
  return res.json();
}