"use client";

import type { ReactNode } from "react";
import { Moon, Sun } from "lucide-react";
import {
  toggleTheme,
  useMotionLevel,
  type MotionLevel,
} from "@/lib/preferences";

export function ThemeToggle() {
  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="Toggle color theme"
      className="inline-flex h-10 w-10 items-center justify-center rounded-md text-muted transition-colors hover:bg-surface hover:text-foreground"
    >
      <Sun className="hidden h-[18px] w-[18px] dark:block" />
      <Moon className="block h-[18px] w-[18px] dark:hidden" />
    </button>
  );
}

const MOTION_OPTIONS: { value: MotionLevel; label: string }[] = [
  { value: "full", label: "Full" },
  { value: "reduced", label: "Reduced" },
  { value: "off", label: "Off" },
];

export function MotionControl() {
  const { level, set } = useMotionLevel();
  return (
    <div
      role="group"
      aria-label="Motion level"
      className="inline-flex items-center rounded-md border border-border p-0.5"
    >
      {MOTION_OPTIONS.map((o) => {
        const active = level === o.value;
        return (
          <button
            key={o.value}
            type="button"
            aria-pressed={active}
            onClick={() => set(o.value)}
            className={
              "min-h-[34px] rounded px-3 text-sm font-medium transition-colors " +
              (active
                ? "bg-accent text-accent-foreground"
                : "text-muted hover:text-foreground")
            }
          >
            {o.label}
          </button>
        );
      })}
    </div>
  );
}

export function AskButton({
  children,
  className = "",
  variant = "primary",
}: {
  children?: ReactNode;
  className?: string;
  variant?: "primary" | "ghost";
}) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-md px-5 py-3 text-sm font-semibold transition-[filter,transform,background-color,color] active:scale-[0.98] ";
  const styles =
    variant === "primary"
      ? "bg-accent text-accent-foreground hover:brightness-110 "
      : "border border-border text-foreground hover:bg-surface ";
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new CustomEvent("chat:open"))}
      className={base + styles + className}
    >
      {children ?? "Ask me anything"}
    </button>
  );
}
