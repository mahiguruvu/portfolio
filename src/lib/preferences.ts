"use client";

import { useCallback, useEffect, useState } from "react";

export type Theme = "light" | "dark";
export type MotionLevel = "full" | "reduced" | "off";

export const THEME_KEY = "portfolio-theme";
export const MOTION_KEY = "portfolio-motion";
export const THEME_EVENT = "preferences:theme";
export const MOTION_EVENT = "preferences:motion";

function systemTheme(): Theme {
  if (typeof window === "undefined" || !window.matchMedia) return "light";
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

function systemMotion(): MotionLevel {
  if (typeof window === "undefined" || !window.matchMedia) return "full";
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ? "reduced"
    : "full";
}

export function getTheme(): Theme {
  if (typeof window === "undefined") return "light";
  const stored = localStorage.getItem(THEME_KEY);
  return stored === "light" || stored === "dark" ? stored : systemTheme();
}

export function getMotionLevel(): MotionLevel {
  if (typeof window === "undefined") return "full";
  const stored = localStorage.getItem(MOTION_KEY);
  return stored === "full" || stored === "reduced" || stored === "off"
    ? stored
    : systemMotion();
}

export function applyTheme(theme: Theme) {
  const root = document.documentElement;
  root.classList.toggle("dark", theme === "dark");
  root.style.colorScheme = theme;
}

export function applyMotion(level: MotionLevel) {
  document.documentElement.dataset.motion = level;
}

export function setTheme(theme: Theme) {
  localStorage.setItem(THEME_KEY, theme);
  applyTheme(theme);
  window.dispatchEvent(new CustomEvent(THEME_EVENT, { detail: theme }));
}

export function toggleTheme() {
  setTheme(getTheme() === "dark" ? "light" : "dark");
}

export function setMotionLevel(level: MotionLevel) {
  localStorage.setItem(MOTION_KEY, level);
  applyMotion(level);
  window.dispatchEvent(new CustomEvent(MOTION_EVENT, { detail: level }));
}

export function useMotionLevel() {
  const [level, setLevel] = useState<MotionLevel>("full");

  useEffect(() => {
    const current = getMotionLevel();
    setLevel(current);
    applyMotion(current);
    const onChange = (e: Event) => {
      const detail = (e as CustomEvent<MotionLevel>).detail;
      setLevel(detail ?? getMotionLevel());
    };
    window.addEventListener(MOTION_EVENT, onChange);
    return () => window.removeEventListener(MOTION_EVENT, onChange);
  }, []);

  const set = useCallback((l: MotionLevel) => setMotionLevel(l), []);
  return { level, set };
}
