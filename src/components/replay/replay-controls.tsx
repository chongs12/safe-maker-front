"use client";

import { useEffect, useRef } from "react";
import { Pause, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCaseReplayStore } from "@/stores/caseReplay";

export function ReplayControls() {
  const frame = useCaseReplayStore((s) => s.frame);
  const speed = useCaseReplayStore((s) => s.speed);
  const playing = useCaseReplayStore((s) => s.playing);
  const setSpeed = useCaseReplayStore((s) => s.setSpeed);
  const setFrame = useCaseReplayStore((s) => s.setFrame);
  const play = useCaseReplayStore((s) => s.play);
  const pause = useCaseReplayStore((s) => s.pause);
  const raf = useRef<number | null>(null);

  useEffect(() => {
    if (!playing) return;
    let last = performance.now();
    const tick = (now: number) => {
      if (now - last > 1000 / (30 * speed)) {
        setFrame(frame + 1);
        last = now;
      }
      raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
    return () => {
      if (raf.current) cancelAnimationFrame(raf.current);
    };
  }, [frame, playing, setFrame, speed]);

  return (
    <div className="flex items-center gap-2" data-testid="replay-controls">
      <Button onClick={() => (playing ? pause() : play())}>{playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}</Button>
      <span className="text-sm text-slate-300">帧 {frame}</span>
      {[1, 2, 4].map((x) => (
        <Button key={x} variant={speed === x ? "default" : "secondary"} onClick={() => setSpeed(x)}>
          {x}x
        </Button>
      ))}
    </div>
  );
}
