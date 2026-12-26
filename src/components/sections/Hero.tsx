import { config, headlines, hero } from "@/content/site";
import { Accent } from "@/lib/text";
import { LiveCall } from "../LiveCall";
import { Button, CornerTicks } from "../ui";

export function Hero() {
  const { markets, industries } = config.trust;
  return (
    <section id="top" className="panel overflow-hidden" aria-labelledby="hero-title">
      <div className="m-2 border border-line sm:m-3">
        {/* ticker */}
        <ul className="label flex flex-wrap items-center gap-x-5 gap-y-2 border-b border-line px-4 py-4 text-bone/60 sm:px-6 lg:justify-between">
          {hero.ticker.map((t, i) => (
            <li key={t} className={`flex items-center gap-5 ${i > 1 ? "hidden md:flex" : ""}`}>
              {i > 0 && <span aria-hidden className="size-1 bg-signal" />}
              {t}
            </li>
          ))}
        </ul>

        <div className="blueprint grid gap-12 px-4 pt-12 pb-10 sm:px-6 md:pt-20 lg:grid-cols-12 lg:gap-8 lg:pb-16">
          <div data-drift="50" className="flex flex-col lg:col-span-7">
            <h1 id="hero-title" className="h-display animate-rise">
              <Accent text={headlines[config.headline]} />
            </h1>
            <p className="mt-8 max-w-[30rem] animate-rise text-[17px] leading-relaxed text-bone/70 [animation-delay:120ms] md:mt-auto md:pt-16">
              {hero.subheadline}
            </p>
            <div className="mt-8 flex animate-rise flex-col gap-3 [animation-delay:200ms] sm:flex-row">
              <Button href={config.bookingUrl}>{hero.primaryCta}</Button>
              <Button href={config.demoUrl} variant="outline" cell={false}>
                <span className="relative grid size-2 place-items-center">
                  <span className="absolute size-2 animate-pulse-ring bg-signal" />
                  <span className="size-2 bg-signal" />
                </span>
                {hero.secondaryCta}
              </Button>
            </div>
          </div>

          <div data-drift="90" className="mt-6 sm:mt-8 lg:col-span-5 lg:mt-0">
            <div className="relative animate-rise [animation-delay:160ms]">
              {/* construction frame around the widget */}
              <div aria-hidden className="absolute -inset-3 border border-dashed border-line-2 sm:-inset-5" />
              <CornerTicks className="-inset-3 text-bone sm:-inset-5" />
              <span aria-hidden className="label absolute -top-9 left-0 text-bone/40 sm:-top-11">
                Example · after-hours call
              </span>
              <LiveCall />
            </div>
          </div>
        </div>

        {(markets.length > 0 || industries.length > 0) && (
          <p className="label border-t border-line px-4 py-4 text-bone/50 sm:px-6">
            Serving businesses in {markets.join(" · ")}
            {industries.length > 0 && <>: {industries.join(" · ")}</>}
          </p>
        )}
      </div>
    </section>
  );
}
