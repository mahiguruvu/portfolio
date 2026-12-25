import { Hero } from "@/components/hero";
import { WorkIndex } from "@/components/work-index";
import { ContactForm } from "@/components/contact-form";
import { AskButton } from "@/components/controls";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";

export default function HomePage() {
  return (
    <>
      <Hero />
      <WorkIndex projects={projects} />

      <section id="about" className="scroll-mt-24 border-t border-border">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              About
            </h2>
          </div>
          <div className="flex flex-col gap-8 lg:col-span-8">
            <div className="flex flex-col gap-4 text-lg leading-relaxed text-foreground/85">
              {profile.bio.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
            <div className="grid gap-6 sm:grid-cols-2">
              {profile.skills.map((g) => (
                <div key={g.group}>
                  <h3 className="text-sm font-semibold text-foreground">
                    {g.group}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">
                    {g.items.join(", ")}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section
        id="contact"
        className="scroll-mt-24 border-t border-border bg-surface/40"
      >
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-12">
          <div className="flex flex-col gap-4 lg:col-span-5">
            <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              Get in touch
            </h2>
            <p className="leading-relaxed text-muted">
              Have a project, role, or question? Send a message and I&apos;ll
              reply, or ask the assistant about my work and availability.
            </p>
            <AskButton variant="ghost" className="self-start">
              Ask the assistant
            </AskButton>
            <p className="text-sm text-muted">
              Or email{" "}
              <a
                href={`mailto:${profile.email}`}
                className="text-accent hover:underline"
              >
                {profile.email}
              </a>
            </p>
          </div>
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
