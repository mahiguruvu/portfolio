import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";
import { AskButton } from "./controls";

export function Hero() {
  const featured = projects.find((p) => p.featured) ?? projects[0];

  return (
    <section className="mx-auto max-w-6xl px-4 pb-16 pt-14 sm:px-6 sm:pb-24 sm:pt-20">
      <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="flex flex-col gap-6 lg:col-span-7">
          <p
            className="animate-rise flex items-center gap-2 text-sm text-muted"
            style={{ animationDelay: "0ms" }}
          >
            <span
              aria-hidden
              className="inline-block h-2 w-2 rounded-full bg-accent"
            />
            {profile.availability} · {profile.location}
          </p>

          <h1
            className="animate-rise text-balance font-display text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.4rem]"
            style={{ animationDelay: "80ms" }}
          >
            {profile.tagline}
          </h1>

          <p
            className="animate-rise max-w-xl text-lg leading-relaxed text-muted"
            style={{ animationDelay: "160ms" }}
          >
            I&apos;m {profile.name}, {profile.role}.
          </p>

          <div
            className="animate-rise flex flex-wrap items-center gap-3"
            style={{ animationDelay: "240ms" }}
          >
            <Link
              href="/#work"
              className="inline-flex items-center gap-2 rounded-md bg-accent px-5 py-3 text-sm font-semibold text-accent-foreground transition-[filter,transform] hover:brightness-110 active:scale-[0.98]"
            >
              View selected work
              <ArrowRight className="h-4 w-4" />
            </Link>
            <AskButton variant="ghost">Ask me anything</AskButton>
          </div>
        </div>

        {featured && (
          <div className="animate-rise lg:col-span-5 lg:pt-2" style={{ animationDelay: "320ms" }}>
            <Link
              href={`/work/${featured.slug}`}
              className="group block border-t-2 border-foreground pt-5"
            >
              <p className="font-mono text-xs text-muted">
                Featured project
                {featured.year ? ` · ${featured.year}` : ""}
              </p>
              <h2 className="mt-3 font-display text-2xl font-semibold tracking-tight transition-colors group-hover:text-accent">
                {featured.title}
              </h2>
              <p className="mt-2 leading-relaxed text-muted">
                {featured.summary}
              </p>
              <div className="mt-4 flex flex-wrap gap-x-3 gap-y-1 font-mono text-[11px] text-muted">
                {featured.tags.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
              <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-accent">
                Read case study
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </span>
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
