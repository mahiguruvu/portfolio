import type { BodyBlock } from "@/content/projects";

export function CaseBody({ blocks }: { blocks: BodyBlock[] }) {
  return (
    <div className="container-prose flex flex-col gap-5 text-[1.05rem] leading-[1.7] text-foreground/90">
      {blocks.map((b, i) => {
        if (b.type === "h2") {
          return (
            <h2
              key={i}
              className="pt-4 font-display text-2xl font-semibold tracking-tight text-foreground"
            >
              {b.text}
            </h2>
          );
        }
        if (b.type === "ul") {
          return (
            <ul key={i} className="flex flex-col gap-2.5">
              {b.items.map((it, j) => (
                <li key={j} className="flex gap-3">
                  <span
                    aria-hidden
                    className="mt-[0.65em] h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                  />
                  <span>{it}</span>
                </li>
              ))}
            </ul>
          );
        }
        if (b.type === "quote") {
          return (
            <blockquote
              key={i}
              className="border-l-2 border-accent pl-5 font-display text-xl italic leading-snug text-foreground"
            >
              {b.text}
            </blockquote>
          );
        }
        return <p key={i}>{b.text}</p>;
      })}
    </div>
  );
}
