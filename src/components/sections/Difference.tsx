import { config, difference } from "@/content/site";
import { CoreArt } from "../Art";
import { Reveal } from "../Reveal";
import { SectionHead } from "../ui";

function Card({ r, i, className = "" }: { r: (typeof difference.rows)[number]; i: number; className?: string }) {
  return (
    <Reveal delay={i * 0.06} className={`relative z-10 ${className}`}>
      <div className="h-full border border-rule bg-paper-2 p-5">
        <div className="label flex items-center justify-between text-ink/45">
          <span>
            0{i + 1} · {r.k}
          </span>
          <span aria-hidden className="size-1.5 bg-signal" />
        </div>
        <p className="mt-6 text-lg leading-snug font-medium tracking-[-0.02em]">{r.us}</p>
        <p className="mt-2 text-[14px] text-ink/40 line-through decoration-ink/25">{r.them}</p>
      </div>
    </Reveal>
  );
}

export function Difference() {
  return (
    <section className="panel-light pad overflow-hidden" aria-labelledby="difference-title">
      <SectionHead
          light
          id="difference-title"
          index="06"
          eyebrow={difference.eyebrow}
          meta={difference.meta}
          title={difference.title}
        />

      <p className="sr-only">
        How working with {config.name} compares with setting up software tools yourself.
      </p>

      <div className="blueprint-light relative mt-14 grid gap-3 border border-rule p-3 md:grid-cols-[1fr_auto_1fr] md:grid-rows-2 md:gap-x-8 md:gap-y-24 md:p-8 lg:gap-14 lg:p-12">
        {/* orbit lines */}
        <svg
          aria-hidden
          viewBox="0 0 400 400"
          className="pointer-events-none absolute top-1/2 left-1/2 hidden w-[min(560px,70%)] -translate-x-1/2 -translate-y-1/2 text-ink md:block"
          fill="none"
        >
          <circle cx="200" cy="200" r="190" stroke="currentColor" strokeOpacity=".12" />
          <circle cx="200" cy="200" r="120" stroke="currentColor" strokeOpacity=".1" strokeDasharray="3 5" />
          <path d="M200 0V400M0 200H400" stroke="currentColor" strokeOpacity=".08" />
        </svg>

        <div className="relative z-10 mx-auto w-40 md:col-start-2 md:row-span-2 md:row-start-1 md:w-44 md:self-center">
          <CoreArt id="core" className="w-full" />
          <p className="label mt-3 text-center text-ink/50">{config.name} / Core</p>
        </div>

        {difference.rows.map((r, i) => (
          <Card
            key={r.k}
            r={r}
            i={i}
            className={[
              "md:col-start-1 md:row-start-1",
              "md:col-start-3 md:row-start-1",
              "md:col-start-1 md:row-start-2",
              "md:col-start-3 md:row-start-2",
            ][i]}
          />
        ))}
      </div>
    </section>
  );
}
