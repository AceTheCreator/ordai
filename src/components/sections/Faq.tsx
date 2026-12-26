import { faqs } from "@/content/site";
import { Accent } from "@/lib/text";
import { Reveal } from "../Reveal";
import { HeaderBar } from "../ui";

export function Faq() {
  return (
    <section id="faq" className="panel pad" aria-labelledby="faq-title">
      <HeaderBar index="07" eyebrow="FAQ" meta="Questions leaders ask" />
      <div className="mt-12 grid gap-10 md:mt-16 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h2 id="faq-title" data-split className="h-section">
            <Accent text="Questions, *answered.*" split />
          </h2>
        </div>
        <div className="border-t border-line lg:col-span-8">
          {faqs.map((f, i) => (
            <Reveal key={f.q} delay={i * 0.03}>
              <details className="group border-b border-line [&_summary::-webkit-details-marker]:hidden" name="faq">
                <summary className="flex cursor-pointer list-none items-center gap-5 py-5 md:py-6">
                  <span className="label w-8 shrink-0 text-bone/35">0{i + 1}</span>
                  <span className="flex-1 text-lg font-medium tracking-[-0.015em] md:text-xl">{f.q}</span>
                  <span
                    aria-hidden
                    className="relative grid size-8 shrink-0 place-items-center border border-line transition-colors group-open:border-signal group-open:bg-signal group-open:text-ink"
                  >
                    <span className="absolute h-px w-3 bg-current" />
                    <span className="absolute h-3 w-px bg-current transition-transform duration-300 group-open:scale-y-0" />
                  </span>
                </summary>
                <p className="max-w-2xl pb-7 pl-13 text-[15px] leading-relaxed text-bone/65">{f.a}</p>
              </details>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
