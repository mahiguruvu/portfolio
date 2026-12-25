"use client";

import { useEffect, useRef, useState } from "react";
import type * as React from "react";
import { Loader2, Send, X } from "lucide-react";

interface Msg {
  role: "user" | "assistant";
  content: string;
  source?: "ai" | "local" | "error";
  note?: string;
}

const GREETING: Msg = {
  role: "assistant",
  content:
    "Ask me anything about my work, skills, or availability. I answer from this portfolio's content.",
};

export function ChatPanel() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([GREETING]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [pending, setPending] = useState<string | null>(null);

  const asideRef = useRef<HTMLElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const lastActive = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const onOpen = (e: Event) => {
      const detail = (e as CustomEvent<{ prompt?: string }>).detail;
      setOpen(true);
      if (detail?.prompt) setPending(detail.prompt);
    };
    window.addEventListener("chat:open", onOpen);
    return () => window.removeEventListener("chat:open", onOpen);
  }, []);

  useEffect(() => {
    if (open) {
      lastActive.current = document.activeElement as HTMLElement;
      const id = requestAnimationFrame(() => inputRef.current?.focus());
      return () => cancelAnimationFrame(id);
    }
    lastActive.current?.focus?.();
  }, [open]);

  useEffect(() => {
    if (open && pending) {
      const p = pending;
      setPending(null);
      void send(p);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, pending]);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight });
  }, [messages, loading]);

  const close = () => setOpen(false);

  async function send(text: string) {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    const userMsg: Msg = { role: "user", content: trimmed };
    const history = [...messages, userMsg].map((m) => ({
      role: m.role,
      content: m.content,
    }));

    setMessages((m) => [...m, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history }),
      });
      const data = await res.json().catch(() => ({}));
      setMessages((m) => [
        ...m,
        {
          role: "assistant",
          content: data.reply || "I couldn't generate a response. Please try again.",
          source: data.source === "ai" ? "ai" : data.source === "error" ? "error" : "local",
          note: data.note,
        },
      ]);
    } catch {
      setMessages((m) => [
        ...m,
        {
          role: "assistant",
          content: "Network error — please try again in a moment.",
          source: "error",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      e.preventDefault();
      close();
      return;
    }
    if (e.key === "Tab" && asideRef.current) {
      const focusables = asideRef.current.querySelectorAll<HTMLElement>(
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
    <div className="fixed inset-0 z-50">
      <div
        className="animate-fade absolute inset-0 bg-black/40"
        onClick={close}
        aria-hidden
      />
      <aside
        ref={asideRef}
        role="dialog"
        aria-modal="true"
        aria-label="Portfolio assistant"
        onKeyDown={onKeyDown}
        className="animate-slide-in absolute inset-y-0 right-0 flex w-full max-w-md flex-col border-l border-border bg-background shadow-xl"
      >
        <div className="flex items-start justify-between gap-4 border-b border-border px-5 py-4">
          <div>
            <h2 className="font-display text-lg font-semibold">
              Ask about my work
            </h2>
            <p className="text-xs text-muted">
              Answers come from this portfolio&apos;s content.
            </p>
          </div>
          <button
            type="button"
            onClick={close}
            aria-label="Close chat"
            className="inline-flex h-9 w-9 items-center justify-center rounded-md text-muted transition-colors hover:bg-surface hover:text-foreground"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div
          ref={listRef}
          aria-live="polite"
          className="thin-scroll flex-1 space-y-4 overflow-y-auto px-5 py-5"
        >
          {messages.map((m, i) => (
            <div
              key={i}
              className={m.role === "user" ? "flex justify-end" : "flex justify-start"}
            >
              <div
                className={
                  "max-w-[85%] rounded-lg px-4 py-3 " +
                  (m.role === "user"
                    ? "bg-accent text-accent-foreground"
                    : "border border-border bg-surface")
                }
              >
                {m.role === "assistant" && m.source && m.source !== "error" && (
                  <span className="mb-1 block font-mono text-[10px] uppercase tracking-wide text-muted">
                    {m.source === "ai" ? "AI assistant" : "Local search"}
                  </span>
                )}
                <p className="whitespace-pre-wrap text-sm leading-relaxed">
                  {m.content}
                </p>
                {m.note && (
                  <p className="mt-2 border-t border-border pt-2 text-[11px] text-muted">
                    {m.note}
                  </p>
                )}
              </div>
            </div>
          ))}

          {loading && (
            <div className="flex items-center gap-2 text-sm text-muted">
              <Loader2 className="h-4 w-4 animate-spin" />
              Thinking…
            </div>
          )}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (input.trim() && !loading) void send(input);
          }}
          className="flex items-center gap-2 border-t border-border p-3"
        >
          <input
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about a project, skill, or availability…"
            aria-label="Message"
            className="min-w-0 flex-1 rounded-md border border-border bg-background px-3 py-2.5 text-sm text-foreground outline-none placeholder:text-muted/70"
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            aria-label="Send message"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-accent text-accent-foreground transition-[filter,transform] hover:brightness-110 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50"
          >
            <Send className="h-4 w-4" />
          </button>
        </form>
      </aside>
    </div>
  );
}
