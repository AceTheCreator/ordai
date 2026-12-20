import { config, flagship, hero } from "@/content/site";
import { Accent } from "@/lib/text";
import { Reveal } from "../Reveal";
import { Button, HeaderBar } from "../ui";

export function Frontdesk() {
  return (
    <section id="frontdesk" className="panel-light pad" aria-labelledby="frontdesk-title">
      <HeaderBar light index="03" eyebrow={flagship.eyebrow} meta={flagship.meta} />

      <div className="mt-12 grid gap-12 md:mt-16 lg:grid-cols-12 lg:gap-10">
        <div className="flex flex-col lg:col-span-5">
          <p data-reveal className="label text-signal">
            {config.flagshipName}
          </p>
          <h2 id="frontdesk-title" data-split className="h-section mt-4">
            <Accent text={flagship.title} split />
          </h2>
          <p data-reveal data-delay="0.15" className="mt-6 max-w-md text-[17px] leading-relaxed text-ink/65">{flagship.body}</p>
          <div data-reveal data-delay="0.25" className="mt-10 flex flex-col gap-3 sm:flex-row lg:mt-auto lg:pt-12">
            <Button href={config.bookingUrl} variant="dark">
              {hero.primaryCta}
            </Button>
            <Button href={config.demoUrl} variant="outline" cell={false}>
              {hero.secondaryCta}
            </Button>
          </div>
        </div>

        <ol className="border-t border-l border-rule lg:col-span-7">
          {flagship.flow.map((f, i) => (
            <Reveal
              as="li"
              key={f.k}
              delay={i * 0.08}
              className="grid grid-cols-[auto_1fr] items-start gap-5 border-r border-b border-rule bg-paper-2 p-5 md:grid-cols-[6rem_10rem_1fr] md:items-center md:gap-6 md:p-6"
            >
              <span className="text-[2.25rem] leading-none font-medium tracking-[-0.05em] text-ink/25 md:text-[2.75rem]">
                0{i + 1}.
              </span>
              <h3 className="text-xl font-medium tracking-[-0.02em] md:text-2xl">{f.k}</h3>
              <p className="col-span-2 text-[15px] leading-relaxed text-ink/60 md:col-span-1">{f.v}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
