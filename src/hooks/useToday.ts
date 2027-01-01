"use client";
import { useSyncExternalStore } from "react";

const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const subscribe = (cb: () => void) => {
  const id = setInterval(cb, 60_000);
  return () => clearInterval(id);
};
const now = () => days.indexOf(new Intl.DateTimeFormat("en-US", { weekday: "short", timeZone: "Africa/Algiers" }).format(new Date()));

/** Day index in Algeria, or null while rendering on the server. */
export const useToday = () => useSyncExternalStore<number | null>(subscribe, now, () => null);
