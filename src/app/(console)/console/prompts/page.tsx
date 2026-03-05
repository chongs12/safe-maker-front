import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function PromptsPage() {
  return (
    <Card data-testid="f8-prompts">
      <CardHeader>
        <CardTitle>Prompt 策略中心</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <Input placeholder="scene" />
        <Input placeholder="system_prompt" />
        <Button>发布新版本</Button>
      </CardContent>
    </Card>
  );
}
