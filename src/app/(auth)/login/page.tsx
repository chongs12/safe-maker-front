"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useAuthStore } from "@/stores/auth";

export default function LoginPage() {
  const [name, setName] = useState("operator");
  const login = useAuthStore((s) => s.login);
  const router = useRouter();
  return (
    <div className="grid min-h-screen place-items-center p-6">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>登录 SafeFlow 工作台</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <Input value={name} onChange={(e) => setName(e.target.value)} />
          <Button
            className="w-full"
            onClick={() => {
              login(name);
              router.push("/console/workbench");
            }}
          >
            登录
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
