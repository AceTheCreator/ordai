import { problem } from "@/content/site";
import { Reveal } from "../Reveal";
import { SectionHead } from "../ui";

export function Problem() {
  return (
    <section className="panel pad" aria-labelledby="problem-title">
      <SectionHead
          id="problem-title"
          index="01"
          eyebrow={problem.eyebrow}
          meta={problem.meta}
          title={problem.title}
          intro={problem.body}
        />
      <div className="mt-14 grid border-t border-l border-line md:grid-cols-3">
        {problem.points.map((p, i) => (
          <Reveal key={p.k} delay={i * 0.08} className="border-r border-b border-line p-6 md:p-8">
            <div className="label flex items-center justify-between text-bone/40">
              <span>{`// 0${i + 1}`}</span>
              <span aria-hidden className="size-1.5 bg-signal" />
            </div>
            <h3 className="mt-14 text-xl font-medium tracking-[-0.02em]">{p.k}</h3>
            <p className="mt-3 text-[15px] leading-relaxed text-bone/60">{p.v}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
