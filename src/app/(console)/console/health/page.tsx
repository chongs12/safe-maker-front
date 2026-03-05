import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const services = [
  { name: "api-gateway", status: "green" },
  { name: "rule-engine", status: "green" },
  { name: "llm-agent", status: "yellow" },
  { name: "image-moderation", status: "green" },
];

export default function HealthPage() {
  return (
    <Card data-testid="f11-health">
      <CardHeader>
        <CardTitle>服务健康页</CardTitle>
      </CardHeader>
      <CardContent className="space-y-2">
        {services.map((s) => (
          <div key={s.name} className="flex items-center justify-between rounded-[2px] border border-slate-700 p-2">
            <span>{s.name}</span>
            <Badge>{s.status}</Badge>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
