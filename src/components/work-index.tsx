"use client";

import { useMemo, useState } from "react";
import type * as React from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { Project } from "@/content/projects";

function TagButton({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={
        "rounded-sm border px-2.5 py-1 font-mono text-[11px] transition-colors " +
        (active
          ? "border-accent bg-accent text-accent-foreground"
          : "border-border text-muted hover:bg-surface hover:text-foreground")
      }
    >
      {children}
    </button>
  );
}

export function WorkIndex({ projects }: { projects: Project[] }) {
  const [query, setQuery] = useState("");
  const [activeTag, setActiveTag] = useState<string | null>(null);
  const [activeSlug, setActiveSlug] = useState<string | null>(null);

  const allTags = useMemo(
    () => Array.from(new Set(projects.flatMap((p) => p.tags))).sort(),
    [projects],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p) => {
      if (activeTag && !p.tags.includes(activeTag)) return false;
      if (!q) return true;
      const haystack = [
        p.title,
        p.summary,
        p.role,
        ...p.tags,
        ...p.stack,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [projects, query, activeTag]);

  const preview =
    projects.find((p) => p.slug === activeSlug) ?? filtered[0] ?? null;

  const clearFilters = () => {
    setQuery("");
    setActiveTag(null);
    setActiveSlug(null);
  };

  return (
    <section id="work" className="scroll-mt-24 border-t border-border bg-surface/40">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="mb-8 flex flex-col gap-3">
          <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            Selected work
          </h2>
          <p className="max-w-xl text-muted">
            Projects from my studies and practice. Hover or keyboard-focus a row for a
            quick preview; open one for details.
          </p>
        </div>

        <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-2">
            <label
              htmlFor="work-filter"
              className="shrink-0 text-sm font-medium text-muted"
            >
              Filter
            </label>
            <input
              id="work-filter"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search projects, tags, tools"
              className="w-full min-w-0 flex-1 rounded-md border border-border bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted/70 lg:w-64 lg:flex-none"
            />
          </div>
          <div className="flex flex-wrap gap-1.5">
            <TagButton active={activeTag === null} onClick={() => setActiveTag(null)}>
              All
            </TagButton>
            {allTags.map((t) => (
              <TagButton
                key={t}
                active={activeTag === t}
                onClick={() => setActiveTag((cur) => (cur === t ? null : t))}
              >
                {t}
              </TagButton>
            ))}
          </div>
        </div>

        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            {filtered.length === 0 ? (
              <div className="border-t border-border py-14">
                <p className="font-display text-xl font-semibold">
                  No projects match those filters.
                </p>
                <p className="mt-2 text-muted">
                  Try a different search term or clear the active tag.
                </p>
                <button
                  type="button"
                  onClick={clearFilters}
                  className="mt-5 inline-flex items-center gap-2 rounded-md border border-border px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-surface"
                >
                  Clear filters
                </button>
              </div>
            ) : (
              <ul className="border-t border-border">
                {filtered.map((p, i) => (
                  <li key={p.slug}>
                    <Link
                      href={`/work/${p.slug}`}
                      onMouseEnter={() => setActiveSlug(p.slug)}
                      onFocus={() => setActiveSlug(p.slug)}
                      className="group -mx-2 grid grid-cols-[2.5rem_1fr] items-baseline gap-x-3 border-b border-border px-2 py-5 transition-colors hover:rounded-md hover:bg-surface sm:grid-cols-[3rem_1fr_auto] sm:gap-x-4"
                    >
                      <span className="font-mono text-xs text-muted">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="min-w-0">
                        <span className="block font-display text-xl font-semibold tracking-tight transition-colors group-hover:text-accent sm:text-2xl">
                          {p.title}
                        </span>
                        <span className="mt-1 block text-sm leading-relaxed text-muted">
                          {p.summary}
                        </span>
                        <span className="mt-2 block font-mono text-[11px] text-muted">
                          {p.tags.join(" · ")}
                        </span>
                      </span>
                      <span className="hidden items-center gap-2 pl-4 text-sm text-muted sm:flex">
                        {p.year}
                        <ArrowUpRight className="h-4 w-4 opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100" />
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <aside className="hidden lg:col-span-5 lg:block">
            {preview && (
              <div className="sticky top-24 border-t-2 border-foreground pt-6">
                <p className="font-mono text-xs text-muted">
                  {[preview.year, preview.role].filter(Boolean).join(" · ")}
                </p>
                <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight">
                  {preview.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {preview.summary}
                </p>
                <div className="mt-4 flex flex-wrap gap-x-3 gap-y-1 font-mono text-[11px] text-muted">
                  {preview.stack.slice(0, 6).map((s) => (
                    <span key={s}>{s}</span>
                  ))}
                </div>
                <Link
                  href={`/work/${preview.slug}`}
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-accent"
                >
                  Open case study
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            )}
          </aside>
        </div>
      </div>
    </section>
  );
}
