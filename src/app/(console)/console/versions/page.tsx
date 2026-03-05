import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function VersionsPage() {
  return (
    <Card data-testid="f7-versions">
      <CardHeader>
        <CardTitle>策略版本中心</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <Button>导出版本</Button>
        <div className="rounded-[2px] border border-slate-700 p-3 text-sm">版本列表区域</div>
      </CardContent>
    </Card>
  );
}
