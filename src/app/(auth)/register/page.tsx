"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function RegisterPage() {
  return (
    <div className="grid min-h-screen place-items-center p-6">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>注册账号</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <Input placeholder="邮箱" />
          <Input placeholder="密码" type="password" />
          <Button className="w-full">创建账号</Button>
          <Link href="/login" className="text-xs text-cyan-400">
            返回登录
          </Link>
        </CardContent>
      </Card>
    </div>
  );
}
