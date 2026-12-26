import { services } from "@/content/site";
import { AgentArt, AutomationArt, CreativeArt, CustomArt } from "../Art";
import { Reveal } from "../Reveal";
import { SectionHead } from "../ui";

const art = [AgentArt, CreativeArt, AutomationArt, CustomArt];

export function Services() {
  return (
    <section id="services" className="panel pad" aria-labelledby="services-title">
      <SectionHead
          id="services-title"
          index="02"
          eyebrow={services.eyebrow}
          meta={services.meta}
          title={services.title}
          intro={services.intro}
          counter={String(services.items.length).padStart(2, "0")}
        />

      <div className="mt-14 grid gap-3 md:grid-cols-2 md:gap-4">
        {services.items.map((s, i) => {
          const Art = art[i];
          return (
            <Reveal as="article" key={s.n} delay={(i % 2) * 0.08} className="group flex flex-col border border-line">
              <div className="label flex items-center justify-between border-b border-line px-4 py-3.5 text-bone/50">
                <span>Service / {s.n}</span>
                <span className="flex items-center gap-3">
                  {s.flagship && <span className="bg-signal px-1.5 py-1 text-ink">Flagship</span>}
                  {s.kind}
                </span>
              </div>
              <div className="blueprint relative grid aspect-[16/10] place-items-center overflow-hidden border-b border-line text-bone">
                <div data-parallax="14" className="w-[78%]">
                  <Art
                    id={`svc-${s.n}`}
                    className="w-full transition-transform duration-700 ease-out-expo group-hover:scale-[1.03]"
                  />
                </div>
              </div>
              <div className="flex flex-1 flex-col p-5 md:p-6">
                <h3 className="text-[clamp(1.4rem,2.2vw,1.75rem)] leading-tight font-medium tracking-[-0.03em]">
                  {s.name}
                </h3>
                <p className="mt-1.5 text-signal-soft">{s.outcome}</p>
                <p className="mt-4 text-[15px] leading-relaxed text-bone/60">{s.body}</p>
                <ul className="mt-6 flex flex-wrap gap-1.5 pt-2 md:mt-auto" aria-label={`${s.name} capabilities`}>
                  {s.tags.map((t) => (
                    <li key={t} className="label border border-line px-2 py-1.5 text-[10px] text-bone/55">
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
