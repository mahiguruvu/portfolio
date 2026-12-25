import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { CaseBody } from "@/components/case-body";
import { getProject, projectSlugs, projects } from "@/content/projects";

export function generateStaticParams() {
  return projectSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  return {
    title: p ? `${p.title} — Case study` : "Project not found",
    description: p?.summary,
  };
}

export default async function CasePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const idx = projects.findIndex((p) => p.slug === project.slug);
  const prev = idx > 0 ? projects[idx - 1] : null;
  const next =
    idx >= 0 && idx < projects.length - 1 ? projects[idx + 1] : null;

  return (
    <article className="mx-auto max-w-4xl px-4 py-14 sm:px-6 sm:py-20">
      <Link
        href="/#work"
        className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" />
        All work
      </Link>

      <header className="mt-6 border-b border-border pb-8">
        <p className="font-mono text-xs text-muted">
          {[project.year, project.role].filter(Boolean).join(" · ")}
        </p>
        <h1 className="mt-3 text-balance font-display text-4xl font-semibold tracking-tight sm:text-5xl">
          {project.title}
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-muted">
          {project.summary}
        </p>
        <div className="mt-5 flex flex-wrap gap-x-4 gap-y-1 font-mono text-xs text-muted">
          {project.stack.join(" · ")}
        </div>
        {project.links.length > 0 && (
          <div className="mt-6 flex flex-wrap gap-3">
            {project.links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-1.5 rounded-md bg-accent px-4 py-2.5 text-sm font-semibold text-accent-foreground transition-[filter,transform] hover:brightness-110 active:scale-[0.98]"
              >
                {l.label}
                <ArrowUpRight className="h-4 w-4" />
              </a>
            ))}
          </div>
        )}
      </header>

      <div className="py-10">
        <CaseBody blocks={project.body} />
      </div>

      <nav className="flex items-start justify-between gap-4 border-t border-border pt-8">
        {prev ? (
          <Link
            href={`/work/${prev.slug}`}
            className="group flex max-w-[45%] flex-col gap-1"
          >
            <span className="text-xs text-muted">Previous</span>
            <span className="font-display text-lg font-semibold tracking-tight transition-colors group-hover:text-accent">
              {prev.title}
            </span>
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link
            href={`/work/${next.slug}`}
            className="group flex max-w-[45%] flex-col items-end gap-1 text-right"
          >
            <span className="text-xs text-muted">Next</span>
            <span className="font-display text-lg font-semibold tracking-tight transition-colors group-hover:text-accent">
              {next.title}
            </span>
          </Link>
        ) : (
          <span />
        )}
      </nav>
    </article>
  );
}
