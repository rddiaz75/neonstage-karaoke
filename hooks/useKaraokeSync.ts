"use client";

import { useCallback, useEffect, useState } from "react";
import type { KaraokeState } from "@/lib/types";

export function formatTime(sec: number | undefined): string {
  const safe = Math.max(0, Math.floor(sec || 0));
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export async function apiRequest(url: string, method = "GET", body?: unknown): Promise<KaraokeState> {
  const res = await fetch(url, {
    method,
    headers: body ? { "Content-Type": "application/json" } : undefined,
    body: body ? JSON.stringify(body) : undefined,
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || "Error en la solicitud");
  }
  const data = await res.json();
  return data.state ?? data;
}

export function useKaraokeSync() {
  const [state, setState] = useState<KaraokeState>({
    roomName: "Sala Principal",
    nowPlaying: null,
    queue: [],
    catalog: [],
    connectedClients: 1,
    clientUrl: "/cliente",
  });

  useEffect(() => {
    let lastEventAt = 0;
    const es = new EventSource("/api/events");

    es.onmessage = (event) => {
      try {
        lastEventAt = Date.now();
        setState(JSON.parse(event.data));
      } catch {
        // Ignorar eventos malformados
      }
    };

    const pollTimer = setInterval(() => {
      if (Date.now() - lastEventAt > 2500) {
        fetch("/api/state", { cache: "no-store" })
          .then((r) => (r.ok ? r.json() : null))
          .then((data) => {
            if (data) setState(data);
          })
          .catch(() => {});
      }
    }, 2000);

    return () => {
      clearInterval(pollTimer);
      es.close();
    };
  }, []);

  const mutate = useCallback(async (url: string, method = "POST", body?: unknown) => {
    const next = await apiRequest(url, method, body);
    if (next && typeof next === "object" && "queue" in next) {
      setState(next);
    }
  }, []);

  return { state, mutate };
}
