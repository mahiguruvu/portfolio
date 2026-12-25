import { profile } from "@/content/profile";
import { MotionControl } from "./controls";

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:flex-row sm:items-end sm:justify-between sm:px-6">
        <div className="max-w-sm">
          <p className="font-display text-lg font-semibold text-foreground">
            {profile.name}
          </p>
          <p className="mt-1 text-sm leading-relaxed text-muted">
            {profile.tagline}
          </p>
          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm">
            <a
              href={`mailto:${profile.email}`}
              className="text-accent hover:underline"
            >
              {profile.email}
            </a>
            {profile.social.map((s) => (
              <a
                key={s.href}
                href={s.href}
                target="_blank"
                rel="noreferrer noopener"
                className="text-muted hover:text-foreground"
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>

        <div className="flex flex-col items-start gap-3 sm:items-end">
          <MotionControl />
          <p className="text-xs text-muted">
            Press <kbd className="font-mono">⌘K</kbd> to search or ask
          </p>
        </div>
      </div>
    </footer>
  );
}
