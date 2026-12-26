import type { Metadata } from "next";
import { CoreArt } from "@/components/Art";
import { Reveal } from "@/components/Reveal";
import { Button, CornerTicks, HeaderBar, SectionHead } from "@/components/ui";
import { about, config, hero } from "@/content/site";
import { Accent } from "@/lib/text";

export const metadata: Metadata = {
  title: "About",
  description: about.metaDescription,
  alternates: { canonical: "/about" },
  openGraph: { url: "/about", title: `About · ${config.name}`, description: about.metaDescription },
};

export default function AboutPage() {
  const { story, mission, values, today, closing } = about;
  return (
    <main id="main" className="flex flex-col gap-2 sm:gap-3">
      {/* Hero */}
      <section id="top" className="panel overflow-hidden" aria-labelledby="about-title">
        <div className="m-2 border border-line sm:m-3">
          <p className="label flex items-center gap-5 border-b border-line px-4 py-4 text-bone/60 sm:px-6">
            <span>{about.hero.eyebrow}</span>
            <span aria-hidden className="size-1 bg-signal" />
            <span>Our story</span>
          </p>
          <div className="blueprint grid gap-12 px-4 pt-12 pb-10 sm:px-6 md:pt-20 lg:grid-cols-12 lg:gap-8 lg:pb-16">
            <div data-drift="50" className="flex flex-col lg:col-span-7">
              <h1 id="about-title" className="h-display animate-rise">
                <Accent text={about.hero.title} />
              </h1>
              <p className="mt-8 max-w-[32rem] animate-rise text-[17px] leading-relaxed text-bone/70 [animation-delay:120ms] md:mt-auto md:pt-16">
                {about.hero.body}
              </p>
            </div>
            <div data-drift="90" className="lg:col-span-5">
              <div className="relative animate-rise [animation-delay:160ms]">
                <CornerTicks className="-inset-3 text-bone sm:-inset-5" />
                <div className="flex aspect-square flex-col border border-dashed border-line-2 text-bone">
                  <div className="grid flex-1 place-items-center">
                    <CoreArt id="about-core" className="w-[78%]" />
                  </div>
                  <p className="label border-t border-line px-4 py-3.5 text-center text-bone/45">
                    {config.name} / Core
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 01 Our story */}
      <section className="panel pad" aria-labelledby="story-title">
        <SectionHead id="story-title" index="01" eyebrow={story.eyebrow} meta={story.meta} title={story.title} />
        <div className="mt-14 grid gap-10 border-t border-line pt-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal as="p" className="text-[clamp(1.5rem,2.6vw,2rem)] leading-tight font-medium tracking-[-0.03em]">
              <span aria-hidden className="mr-3 inline-block size-2 -translate-y-1 bg-signal" />
              {story.lead}
            </Reveal>
          </div>
          <div className="flex max-w-2xl flex-col gap-6 lg:col-span-7">
            {story.paragraphs.map((p, i) => (
              <Reveal
                as="p"
                key={i}
                delay={i * 0.08}
                className={
                  i === story.paragraphs.length - 1
                    ? "text-[19px] leading-relaxed text-bone"
                    : "text-[17px] leading-relaxed text-bone/65"
                }
              >
                {p}
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 02 Mission & vision (light panel) */}
      <section className="panel-light pad" aria-labelledby="mission-title">
        <HeaderBar light index="02" eyebrow={mission.eyebrow} meta={mission.meta} />
        <h2 id="mission-title" data-split className="h-section mt-10 max-w-3xl">
          <Accent text={mission.title} split />
        </h2>
        <div className="mt-14 grid gap-3 md:grid-cols-2 md:gap-4">
          {mission.items.map((m, i) => (
            <Reveal key={m.k} delay={i * 0.1} className="flex flex-col border border-rule bg-paper-2 p-6 md:p-10">
              <p className="label flex items-center gap-3 text-ink/55">
                <span aria-hidden className="size-1.5 bg-signal" />
                {m.k}
              </p>
              <p className="mt-12 text-[clamp(1.35rem,2.4vw,1.85rem)] leading-snug font-medium tracking-[-0.025em] text-ink md:mt-20">
                {m.v}
              </p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 03 Values */}
      <section className="panel pad" aria-labelledby="values-title">
        <SectionHead
          id="values-title"
          index="03"
          eyebrow={values.eyebrow}
          meta={values.meta}
          title={values.title}
          counter={String(values.items.length).padStart(2, "0")}
        />
        <div className="mt-14 grid border-t border-l border-line sm:grid-cols-2 lg:grid-cols-4">
          {values.items.map((p, i) => (
            <Reveal key={p.k} delay={i * 0.08} className="flex flex-col border-r border-b border-line p-6 md:p-8">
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

      {/* 04 Where we are today */}
      <section className="panel pad" aria-labelledby="today-title">
        <SectionHead id="today-title" index="04" eyebrow={today.eyebrow} meta={today.meta} title={today.title} />
        <ol className="mt-14 border-t border-line">
          {today.points.map((p, i) => (
            <Reveal
              as="li"
              key={p.k}
              delay={i * 0.06}
              className="grid gap-2 border-b border-line py-7 md:grid-cols-12 md:items-baseline md:gap-6"
            >
              <span className="label text-bone/40 md:col-span-1">{`0${i + 1}`}</span>
              <h3 className="text-2xl font-medium tracking-[-0.03em] md:col-span-4 md:text-3xl">{p.k}</h3>
              <p className="max-w-xl text-[16px] leading-relaxed text-bone/60 md:col-span-7">{p.v}</p>
            </Reveal>
          ))}
        </ol>
      </section>

      {/* Closing */}
      <section className="panel pad" aria-labelledby="closing-title">
        <div className="grid gap-10 border border-line p-6 md:p-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <h2 id="closing-title" data-split className="h-section">
              <Accent text={closing.title} split />
            </h2>
            <p data-reveal data-delay="0.1" className="mt-6 max-w-md text-[17px] leading-relaxed text-bone/65">
              {closing.body}
            </p>
          </div>
          <div data-reveal data-delay="0.2" className="flex flex-col gap-3 lg:col-span-4 lg:items-end">
            <Button href={config.bookingUrl}>{hero.primaryCta}</Button>
            <a href={`mailto:${config.email}`} className="label text-bone/55 transition-colors hover:text-signal">
              or email {config.email}
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
