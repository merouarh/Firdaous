"use client";
import { m } from "framer-motion";
import { type ReactNode, useEffect, useState } from "react";
import { ribbonEase } from "@/animations/presets";

// The first page must paint at once; only later navigations are animated.
let firstLoad = true;

export default function Template({ children }: { children: ReactNode }) {
  const [animate] = useState(() => !firstLoad);
  useEffect(() => {
    firstLoad = false;
  }, []);
  return (
    <m.div initial={animate ? { opacity: 0, y: 14 } : false} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, ease: ribbonEase }}>
      {children}
    </m.div>
  );
}
