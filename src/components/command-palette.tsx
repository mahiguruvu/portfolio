"use client";

import { useEffect, useRef, useState } from "react";
import type * as React from "react";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  FolderOpen,
  MessageSquare,
  Search,
  Sparkles,
} from "lucide-react";
import { searchIndex, type SearchResult } from "@/lib/search";
import {
  setMotionLevel,
  toggleTheme,
  type MotionLevel,
} from "@/lib/preferences";

export function CommandPalette() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const lastActive = useRef<HTMLElement | null>(null);

  const results: SearchResult[] = searchIndex(query);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    const onOpen = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener("cmdk:open", onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("cmdk:open", onOpen);
    };
  }, []);

  useEffect(() => {
    if (open) {
      lastActive.current = document.activeElement as HTMLElement;
      setQuery("");
      setActiveIndex(0);
      const id = requestAnimationFrame(() => inputRef.current?.focus());
      return () => cancelAnimationFrame(id);
    }
    lastActive.current?.focus?.();
  }, [open]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (activeIndex > results.length - 1) {
      setActiveIndex(Math.max(0, results.length - 1));
    }
  }, [results.length, activeIndex]);

  const close = () => setOpen(false);

  const select = (r: SearchResult) => {
    if (r.action === "chat") {
      const prompt = r.id === "ask-ai" ? query.trim() : "";
      window.dispatchEvent(
        new CustomEvent("chat:open", { detail: { prompt } }),
      );
      close();
      return;
    }
    if (r.action === "theme-toggle") {
      toggleTheme();
      close();
      return;
    }
    if (r.action && r.action.startsWith("motion-")) {
      setMotionLevel(r.action.replace("motion-", "") as MotionLevel);
      close();
      return;
    }
    if (r.href) {
      router.push(r.href);
      close();
    }
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      e.preventDefault();
      close();
      return;
    }
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((i) => Math.min(i + 1, results.length - 1));
      return;
    }
    if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((i) => Math.max(i - 1, 0));
      return;
    }
    if (e.key === "Enter") {
      e.preventDefault();
      const r = results[activeIndex];
      if (r) select(r);
      return;
    }
    if (e.key === "Tab" && dialogRef.current) {
      const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
        "input, button, a[href]",
      );
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-[10vh] sm:pt-[14vh]">
      <div
        className="animate-fade absolute inset-0 bg-black/40"
        onClick={close}
        aria-hidden
      />
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label="Command palette"
        onKeyDown={onKeyDown}
        className="animate-scale-in relative w-full max-w-xl overflow-hidden rounded-lg border border-border bg-background shadow-lg"
      >
        <div className="flex items-center gap-3 border-b border-border px-4">
          <Search className="h-4 w-4 shrink-0 text-muted" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects, pages, or ask a question…"
            aria-label="Search or ask"
            className="h-12 w-full bg-transparent text-sm text-foreground outline-none placeholder:text-muted/70"
          />
          <kbd className="shrink-0 rounded border border-border bg-surface px-1.5 py-0.5 font-mono text-[11px] text-muted">
            ESC
          </kbd>
        </div>

        <ul
          role="listbox"
          className="thin-scroll max-h-[52vh] overflow-y-auto p-2"
        >
          {results.length === 0 ? (
            <li className="px-3 py-8 text-center text-sm text-muted">
              No results. Try a project name, or type a question for the
              assistant.
            </li>
          ) : (
            results.map((r, i) => (
              <li key={r.id} role="option" aria-selected={i === activeIndex}>
                <button
                  type="button"
                  onMouseEnter={() => setActiveIndex(i)}
                  onClick={() => select(r)}
                  className={
                    "flex w-full items-center gap-3 rounded-md px-3 py-2.5 text-left " +
                    (i === activeIndex ? "bg-surface" : "")
                  }
                >
                  <span className="shrink-0">
                    {r.kind === "answer" ? (
                      <Sparkles className="h-4 w-4 text-accent" />
                    ) : r.kind === "project" ? (
                      <FolderOpen className="h-4 w-4 text-muted" />
                    ) : r.action === "chat" ? (
                      <MessageSquare className="h-4 w-4 text-muted" />
                    ) : (
                      <ArrowRight className="h-4 w-4 text-muted" />
                    )}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-medium text-foreground">
                      {r.title}
                    </span>
                    {r.subtitle && (
                      <span className="block truncate text-xs text-muted">
                        {r.subtitle}
                      </span>
                    )}
                  </span>
                </button>
              </li>
            ))
          )}
        </ul>

        <div className="flex gap-4 border-t border-border px-4 py-2 text-[11px] text-muted">
          <span>↑↓ navigate</span>
          <span>↵ select</span>
          <span className="ml-auto">⌘K to toggle</span>
        </div>
      </div>
    </div>
  );
}
