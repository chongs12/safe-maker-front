"use client";

import ReactECharts from "echarts-for-react";

export function MetricChart() {
  return (
    <div data-testid="metric-chart">
      <ReactECharts
        style={{ height: 220 }}
        option={{
          backgroundColor: "transparent",
          tooltip: { trigger: "axis" },
          xAxis: { type: "category", data: ["10:00", "10:05", "10:10", "10:15", "10:20"] },
          yAxis: { type: "value" },
          series: [
            {
              type: "line",
              data: [0.5, 0.62, 0.71, 0.66, 0.74],
              smooth: true,
              lineStyle: { color: "#22d3ee" },
              areaStyle: { color: "rgba(34,211,238,0.2)" },
            },
          ],
        }}
      />
    </div>
  );
}
