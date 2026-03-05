import { MetricChart } from "@/components/flow/metric-chart";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function MonitorPage() {
  return (
    <Card data-testid="f10-monitor">
      <CardHeader>
        <CardTitle>监控总览</CardTitle>
      </CardHeader>
      <CardContent>
        <MetricChart />
      </CardContent>
    </Card>
  );
}
