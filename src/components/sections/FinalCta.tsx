import { config, finalCta, hero } from "@/content/site";
import { Accent } from "@/lib/text";
import { Reveal } from "../Reveal";
import { Button, CornerTicks } from "../ui";

export function FinalCta({ index = "08" }: { index?: string }) {
  return (
    <section id="contact" className="panel overflow-hidden" aria-labelledby="cta-title">
      <div className="blueprint relative m-2 border border-line px-5 py-20 sm:m-3 sm:px-8 md:py-32">
        <CornerTicks className="m-3 text-bone" />
        <div className="mx-auto max-w-4xl text-center">
          <Reveal>
            <span className="chip text-bone/80">{index} / Start here</span>
          </Reveal>
          <h2 id="cta-title" data-split className="h-display mt-8">
            <Accent text={finalCta.title} split />
          </h2>
          <Reveal delay={0.1}>
            <p className="mx-auto mt-8 max-w-xl text-[17px] leading-relaxed text-bone/65">{finalCta.body}</p>
          </Reveal>
          <Reveal delay={0.16}>
            <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
              <Button href={config.bookingUrl}>{hero.primaryCta}</Button>
              <Button href={config.demoUrl} variant="outline" cell={false}>
                {hero.secondaryCta}
              </Button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
