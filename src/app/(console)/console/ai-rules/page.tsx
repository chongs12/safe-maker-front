import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function AiRulesPage() {
  return (
    <Card data-testid="f9-ai-rules">
      <CardHeader>
        <CardTitle>AI 规则助手</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <Button>生成候选规则</Button>
        <div className="rounded-[2px] border border-slate-700 p-3 text-sm">候选规则预览区</div>
      </CardContent>
    </Card>
  );
}
