"use client";

import { useEffect, useRef, useState } from "react";
import type { WorkflowEvent } from "@/lib/types";

interface UseSSEOptions {
  url: string;
  enabled: boolean;
  onEvent: (evt: WorkflowEvent) => void;
}

export function useSSE({ url, enabled, onEvent }: UseSSEOptions) {
  const [connected, setConnected] = useState(false);
  const retries = useRef(0);
  const wsRef = useRef<WebSocket | null>(null);

  useEffect(() => {
    if (!enabled) return;
    let closed = false;
    let source: EventSource | null = null;
    let timeout: ReturnType<typeof setTimeout> | null = null;

    const connectWs = () => {
      const host = window.location.host;
      const ws = new WebSocket(`ws://${host}/ws`);
      wsRef.current = ws;
      ws.onopen = () => setConnected(true);
      ws.onmessage = (message) => {
        const data = JSON.parse(message.data) as WorkflowEvent;
        onEvent(data);
      };
      ws.onclose = () => {
        setConnected(false);
        if (!closed) reconnect();
      };
    };

    const reconnect = () => {
      retries.current += 1;
      const delay = Math.min(20000, 3000 * 2 ** (retries.current - 1));
      timeout = setTimeout(() => {
        if (process.env.NEXT_PUBLIC_WS === "1") connectWs();
        else connectSse();
      }, delay);
    };

    const connectSse = () => {
      source = new EventSource(url);
      source.onopen = () => {
        retries.current = 0;
        setConnected(true);
      };
      source.onmessage = (message) => {
        const data = JSON.parse(message.data) as WorkflowEvent;
        onEvent(data);
      };
      source.onerror = () => {
        setConnected(false);
        source?.close();
        if (!closed) {
          if (process.env.NEXT_PUBLIC_WS === "1") connectWs();
          else reconnect();
        }
      };
    };

    connectSse();

    return () => {
      closed = true;
      source?.close();
      wsRef.current?.close();
      if (timeout) clearTimeout(timeout);
    };
  }, [enabled, onEvent, url]);

  return { connected };
}
