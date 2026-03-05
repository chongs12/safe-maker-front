"use client";

import { animate, motion, useMotionValue, useTransform } from "framer-motion";
import { useEffect } from "react";

export function RollingNumber({ value }: { value: number }) {
  const mv = useMotionValue(0);
  const text = useTransform(mv, (latest) => latest.toFixed(2));

  useEffect(() => {
    const control = animate(mv, value, { duration: 0.35 });
    return () => control.stop();
  }, [mv, value]);

  return <motion.span>{text}</motion.span>;
}
