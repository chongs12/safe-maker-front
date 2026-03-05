import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function AuditsPage() {
  return (
    <Card data-testid="f6-audits">
      <CardHeader>
        <CardTitle>审计日志中心</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="grid grid-cols-3 gap-2">
          <Input placeholder="user_id" />
          <Input placeholder="action" />
          <Input placeholder="source" />
        </div>
        <div className="rounded-[2px] border border-slate-700 p-3 text-sm">审计列表区域</div>
      </CardContent>
    </Card>
  );
}
