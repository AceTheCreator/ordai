import { howWeWork } from "@/content/site";
import { ProcessArt } from "../Art";
import { Reveal } from "../Reveal";
import { Button, SectionHead } from "../ui";

export function Process() {
  return (
    <section id="process" className="panel pad" aria-labelledby="process-title">
      <SectionHead
          id="process-title"
          index="05"
          eyebrow={howWeWork.eyebrow}
          meta={howWeWork.meta}
          title={howWeWork.title}
          intro={howWeWork.intro}
          action={
            <Button href="/about" variant="outline">
              More about us
            </Button>
          }
        />

      <div className="mt-14 grid gap-3 lg:grid-cols-12 lg:gap-4">
        <div className="lg:col-span-5">
          <div className="blueprint sticky top-24 flex aspect-square flex-col border border-line text-bone">
            <div className="grid flex-1 place-items-center">
              <div data-parallax="22" className="w-[80%]">
                <ProcessArt id="process" className="w-full" />
              </div>
            </div>
            <p className="label border-t border-line px-4 py-3.5 text-center text-bone/45">
              Discovery · Build · Run
            </p>
          </div>
        </div>

        <ol className="flex flex-col gap-3 lg:col-span-7 lg:gap-4">
          {howWeWork.steps.map((s, i) => (
            <Reveal as="li" key={s.k} delay={i * 0.08} className="flex flex-1 flex-col border border-line p-5 md:p-7">
              <div className="flex items-start justify-between gap-4">
                <span className="text-[clamp(3rem,6vw,4.5rem)] leading-none font-medium tracking-[-0.06em] text-bone/25">
                  {s.n}.
                </span>
                <div className="text-right">
                  <h3 className="text-2xl font-medium tracking-[-0.03em] md:text-3xl">{s.k}</h3>
                  <p className="label mt-2 text-signal-soft">{s.meta}</p>
                </div>
              </div>
              <p className="mt-8 max-w-lg text-[15px] leading-relaxed text-bone/60 md:mt-auto md:pt-10">{s.v}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
