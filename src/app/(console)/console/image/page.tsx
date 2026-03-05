"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function ImagePage() {
  return (
    <Card data-testid="f3-image">
      <CardHeader>
        <CardTitle>图片审核中心</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <Input placeholder="输入图片 URL" />
        <div className="grid h-56 place-items-center rounded-[2px] border border-slate-700 bg-slate-900">预览区</div>
        <Button>开始图片审核</Button>
      </CardContent>
    </Card>
  );
}
