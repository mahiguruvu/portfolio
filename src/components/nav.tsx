"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, Search, MessageSquare, X } from "lucide-react";
import { profile } from "@/content/profile";
import { AskButton, ThemeToggle } from "./controls";

const LINKS = [
  { href: "/#work", label: "Work" },
  { href: "/#about", label: "About" },
  { href: "/#contact", label: "Contact" },
];

const iconBtn =
  "inline-flex h-10 w-10 items-center justify-center rounded-md text-muted transition-colors hover:bg-surface hover:text-foreground";

export function Nav() {
  const [open, setOpen] = useState(false);

  const openPalette = () =>
    window.dispatchEvent(new CustomEvent("cmdk:open"));
  const openChat = () => window.dispatchEvent(new CustomEvent("chat:open"));

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        <Link
          href="/"
          className="font-display text-lg font-semibold tracking-tight text-foreground"
        >
          {profile.shortName ?? profile.name}
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
          {LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="rounded-md px-3 py-2 text-sm text-muted transition-colors hover:bg-surface hover:text-foreground"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-0.5">
          <button
            type="button"
            onClick={openPalette}
            className="hidden items-center gap-2 rounded-md border border-border px-3 py-2 text-sm text-muted transition-colors hover:bg-surface hover:text-foreground sm:inline-flex"
          >
            <Search className="h-4 w-4" />
            <span>Search</span>
            <kbd className="rounded border border-border bg-surface px-1.5 py-0.5 font-mono text-[11px] text-muted">
              ⌘K
            </kbd>
          </button>
          <button
            type="button"
            onClick={openPalette}
            aria-label="Search"
            className={iconBtn + " sm:hidden"}
          >
            <Search className="h-[18px] w-[18px]" />
          </button>
          <button
            type="button"
            onClick={openChat}
            aria-label="Ask the assistant"
            className={iconBtn}
          >
            <MessageSquare className="h-[18px] w-[18px]" />
          </button>
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className={iconBtn + " md:hidden"}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="animate-fade border-t border-border bg-background md:hidden">
          <nav
            className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-4"
            aria-label="Mobile"
          >
            {LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-md px-3 py-3 text-base text-foreground transition-colors hover:bg-surface"
              >
                {l.label}
              </Link>
            ))}
            <div className="pt-3">
              <AskButton className="w-full" >Ask the assistant</AskButton>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
