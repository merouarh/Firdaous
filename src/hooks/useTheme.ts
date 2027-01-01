"use client";
import { useSyncExternalStore } from "react";

export type Theme = "light" | "dark";
const listeners = new Set<() => void>();
const read = (): Theme => (document.documentElement.dataset.theme === "dark" ? "dark" : "light");

export function setTheme(theme: Theme) {
  const root = document.documentElement;
  root.classList.add("theme-fade");
  root.dataset.theme = theme;
  try {
    localStorage.setItem("cef-theme", theme);
  } catch {
    // Storage blocked: the theme still changes for this visit.
  }
  listeners.forEach((l) => l());
  setTimeout(() => root.classList.remove("theme-fade"), 400);
}

export const useTheme = () =>
  useSyncExternalStore<Theme | null>(
    (cb) => {
      listeners.add(cb);
      return () => void listeners.delete(cb);
    },
    read,
    () => null,
  );
