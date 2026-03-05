"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function BatchPage() {
  return (
    <Card data-testid="f2-batch">
      <CardHeader>
        <CardTitle>批量审核中心</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <Input placeholder="粘贴多条内容，换行分隔" />
        <Button>提交批量审核</Button>
      </CardContent>
    </Card>
  );
}
