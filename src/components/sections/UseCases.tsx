import { useCases } from "@/content/site";
import { IndustryIcon } from "../Art";
import { Reveal } from "../Reveal";
import { SectionHead } from "../ui";

export function UseCases() {
  return (
    <section className="panel pad" aria-labelledby="usecases-title">
      <SectionHead
          id="usecases-title"
          index="04"
          eyebrow={useCases.eyebrow}
          meta={useCases.meta}
          title={useCases.title}
        />
      <div className="mt-14 grid border-t border-l border-line sm:grid-cols-2 lg:grid-cols-3">
        {useCases.items.map((u, i) => (
          <Reveal
            as="article"
            key={u.k}
            delay={(i % 3) * 0.06}
            className="group flex min-h-[260px] flex-col border-r border-b border-line p-5 transition-colors duration-500 hover:bg-ink-2 md:p-6"
          >
            <div className="label flex items-center justify-between text-bone/40">
              <span>{`// 0${i + 1}`}</span>
              <span aria-hidden className={`size-1.5 ${i % 2 ? "bg-amber" : "bg-signal"}`} />
            </div>
            <IndustryIcon i={i} className="mt-8 size-7" />
            <div className="mt-auto pt-10">
              <h3 className="label text-[12px] text-bone">{u.k}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-bone/60">{u.v}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
