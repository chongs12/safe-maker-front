import type { NextRequest } from "next/server";

export const dynamic = "force-dynamic";

const intents = {
  "generate-rule": ["解析案例", "聚类风险点", "合成规则", "产出建议"],
  "replay-sample": ["加载样本", "回放网关", "回放规则", "回放模型"],
  "export-version": ["汇总规则", "构建快照", "落盘版本", "完成导出"],
};

export async function GET(req: NextRequest) {
  const intent = (req.nextUrl.searchParams.get("intent") ?? "generate-rule") as keyof typeof intents;
  const steps = intents[intent] ?? intents["generate-rule"];
  const stream = new ReadableStream({
    start(controller) {
      const encoder = new TextEncoder();
      const write = (data: object) => controller.enqueue(encoder.encode(`data: ${JSON.stringify(data)}\n\n`));
      let i = 0;
      const timer = setInterval(() => {
        if (i < steps.length) {
          write({ type: "step", payload: { name: steps[i], detail: `${steps[i]}完成` } });
          write({ type: "score", payload: { value: 0.55 + i * 0.1 } });
          write({ type: "rule-hit", payload: { rule: i % 2 === 0 ? "rule" : "llm" } });
          i += 1;
        } else {
          write({
            type: "final",
            payload: {
              action: i % 2 === 0 ? "block" : "review",
              confidence: 0.77,
              reason: `${intent} 已完成`,
              evidence: "证据链已生成",
              traceId: `trace_${Date.now()}`,
            },
          });
          clearInterval(timer);
          controller.close();
        }
      }, 120);
      req.signal.addEventListener("abort", () => {
        clearInterval(timer);
      });
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache, no-transform",
      Connection: "keep-alive",
    },
  });
}
