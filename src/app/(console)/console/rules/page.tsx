"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function RulesPage() {
  return (
    <Card data-testid="f4-rules">
      <CardHeader>
        <CardTitle>规则管理台</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="grid grid-cols-2 gap-2">
          <Input placeholder="Pattern" />
          <Input placeholder="Action" />
        </div>
        <Button>新增规则</Button>
      </CardContent>
    </Card>
  );
}
