# SafeFlow Front

## 技术栈

- Next.js 15+ / React 19 / TypeScript
- Tailwind CSS / shadcn 风格组件
- TanStack Query / Zustand
- React Flow / ECharts / Framer Motion
- Vitest / Playwright / GitHub Actions

## 环境变量

创建 `.env.local`：

```bash
NEXT_PUBLIC_API_BASE=http://localhost:8080
NEXT_PUBLIC_WS=0
```

可选：

- `NEXT_PUBLIC_WS=1` 时，SSE 不可用会自动尝试 `ws://{host}/ws`

## 端口规划

- `3000` 前端应用
- `3100` Mock SSE 服务

## 本地开发

```bash
npm install
npm run dev
```

Mock SSE（可选）：

```bash
npm run mock:sse
```

## 质量命令

```bash
npm run lint
npm run typecheck
npm run test
npm run test:e2e
npm run build
```

## 部署

```bash
docker build -t safeflow-front .
docker run -p 3000:3000 safeflow-front
```

默认使用 standalone 运行，支持 `next start` 或容器化部署。
