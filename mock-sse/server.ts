import { createServer } from "node:http";

const server = createServer((req, res) => {
  if (req.url?.startsWith("/workflow")) {
    res.writeHead(200, {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache",
      Connection: "keep-alive",
      "Access-Control-Allow-Origin": "*",
    });
    let i = 0;
    const timer = setInterval(() => {
      if (i < 4) {
        res.write(`data: ${JSON.stringify({ type: "step", payload: { name: `mock-step-${i + 1}`, detail: "ok" } })}\n\n`);
        i += 1;
      } else {
        res.write(`data: ${JSON.stringify({ type: "final", payload: { action: "review", confidence: 0.8, reason: "mock done", evidence: "mock", traceId: "mock-1" } })}\n\n`);
        clearInterval(timer);
        res.end();
      }
    }, 120);
    req.on("close", () => clearInterval(timer));
    return;
  }
  res.writeHead(404);
  res.end("not found");
});

server.listen(3100, () => {
  console.log("mock-sse listening on 3100");
});
