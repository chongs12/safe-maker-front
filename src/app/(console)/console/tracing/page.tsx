import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function TracingPage() {
  return (
    <Card data-testid="f12-tracing">
      <CardHeader>
        <CardTitle>链路追踪页</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <Input placeholder="request_id" />
        <Link href="http://localhost:16686" target="_blank">
          <Button>打开 Jaeger</Button>
        </Link>
      </CardContent>
    </Card>
  );
}
