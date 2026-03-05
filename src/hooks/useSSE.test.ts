import { describe, expect, it, vi } from "vitest";
import { renderHook } from "@testing-library/react";
import { useSSE } from "@/hooks/useSSE";

class MockEventSource {
  static instances: MockEventSource[] = [];
  onopen: ((ev: Event) => void) | null = null;
  onmessage: ((ev: MessageEvent<string>) => void) | null = null;
  onerror: ((ev: Event) => void) | null = null;
  constructor(url: string) {
    void url;
    MockEventSource.instances.push(this);
    setTimeout(() => {
      this.onopen?.(new Event("open"));
      this.onmessage?.(new MessageEvent("message", { data: JSON.stringify({ type: "score", payload: { value: 0.7 } }) }));
    }, 10);
  }
  close() {}
}

describe("useSSE", () => {
  it("enabled=false 时不连接", () => {
    vi.stubGlobal("EventSource", MockEventSource);
    const onEvent = vi.fn();
    renderHook(() => useSSE({ url: "/api/sse/workflow", enabled: false, onEvent }));
    expect(MockEventSource.instances.length).toBe(0);
  });

  it("可接收事件并连接", async () => {
    MockEventSource.instances = [];
    vi.stubGlobal("EventSource", MockEventSource);
    const onEvent = vi.fn();
    renderHook(() => useSSE({ url: "/api/sse/workflow", enabled: true, onEvent }));
    await new Promise((r) => setTimeout(r, 30));
    expect(onEvent).toHaveBeenCalled();
  });

  it("SSE 错误后按 3s 指数退避重连", async () => {
    MockEventSource.instances = [];
    vi.useFakeTimers();
    vi.stubGlobal("EventSource", MockEventSource);
    const onEvent = vi.fn();
    renderHook(() => useSSE({ url: "/api/sse/workflow", enabled: true, onEvent }));
    expect(MockEventSource.instances.length).toBe(1);
    MockEventSource.instances[0].onerror?.(new Event("error"));
    vi.advanceTimersByTime(2999);
    expect(MockEventSource.instances.length).toBe(1);
    vi.advanceTimersByTime(1);
    expect(MockEventSource.instances.length).toBe(2);
    vi.useRealTimers();
  });

  it("开启 WS 开关时在 SSE 出错后降级 websocket", async () => {
    MockEventSource.instances = [];
    vi.stubGlobal("EventSource", MockEventSource);
    const old = process.env.NEXT_PUBLIC_WS;
    process.env.NEXT_PUBLIC_WS = "1";
    class MockWebSocket {
      static called = 0;
      onopen: (() => void) | null = null;
      onmessage: ((ev: MessageEvent) => void) | null = null;
      onclose: (() => void) | null = null;
      constructor(url: string) {
        void url;
        MockWebSocket.called += 1;
      }
      close() {}
    }
    vi.stubGlobal("WebSocket", MockWebSocket as unknown as typeof WebSocket);
    const onEvent = vi.fn();
    renderHook(() => useSSE({ url: "/api/sse/workflow", enabled: true, onEvent }));
    MockEventSource.instances[0].onerror?.(new Event("error"));
    expect(MockWebSocket.called).toBeGreaterThan(0);
    process.env.NEXT_PUBLIC_WS = old;
  });
});
