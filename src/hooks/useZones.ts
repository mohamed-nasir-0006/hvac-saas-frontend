// src/hooks/useZones.ts
import { useState, useEffect, useCallback } from "react";
import { fetchZones, updateTemperature, updateMode, updateStatus } from "../api";

export interface Zone {
  zone_id: string;
  name: string;
  temperature: number;
  target_temperature: number;
  unit: string;
  mode: string;
  status: string;
  humidity: number;
  updated_at: string;
}

export function useZones() {
  const [zones, setZones] = useState<Zone[]>([]);
  const [loading, setLoading] = useState(true);

  const loadZones = useCallback(async () => {
    try {
      const data = await fetchZones();
      setZones(data);
    } catch (err) {
      console.error("Failed to load zones:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  // Load zones on mount
  useEffect(() => {
    loadZones();
  }, [loadZones]);

  // Poll every 5 seconds for real-time updates
  useEffect(() => {
    const interval = setInterval(loadZones, 5000);
    return () => clearInterval(interval);
  }, [loadZones]);

  const setTemperature = async (zoneId: string, temp: number, changedBy = "manual") => {
    await updateTemperature(zoneId, temp, changedBy);
    await loadZones(); // Refresh immediately
  };

  const setMode = async (zoneId: string, mode: string, changedBy = "manual") => {
    await updateMode(zoneId, mode, changedBy);
    await loadZones();
  };

  const setZoneStatus = async (zoneId: string, status: string, changedBy = "manual") => {
    await updateStatus(zoneId, status, changedBy);
    await loadZones();
  };

  return { zones, loading, loadZones, setTemperature, setMode, setZoneStatus };
}