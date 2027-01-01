"use client";
import { Moon, Sun } from "lucide-react";
import { useTranslations } from "next-intl";
import { setTheme, useTheme } from "@/hooks/useTheme";

export function ThemeToggle() {
  const t = useTranslations("settings");
  const theme = useTheme();
  const next = theme === "dark" ? "light" : "dark";
  return (
    <button type="button" onClick={() => setTheme(next)} aria-label={t(next === "dark" ? "toDark" : "toLight")} className="relative grid size-11 shrink-0 place-items-center rounded-full transition-colors hover:bg-surface">
      {/* CSS decides which icon shows, so it is right before hydration too. */}
      <Moon className="absolute size-5 transition-[transform,opacity] duration-500 ease-ribbon dark:-rotate-90 dark:opacity-0" aria-hidden />
      <Sun className="absolute size-5 rotate-90 opacity-0 transition-[transform,opacity] duration-500 ease-ribbon dark:rotate-0 dark:opacity-100" aria-hidden />
    </button>
  );
}
