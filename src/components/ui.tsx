import Link from "next/link";
import { Accent } from "@/lib/text";

type BtnProps = {
  href: string;
  children: React.ReactNode;
  variant?: "solid" | "outline" | "dark";
  className?: string;
  /** Show the » cell. */
  cell?: boolean;
};

function isExternal(href: string) {
  return /^(https?:|mailto:|tel:)/.test(href);
}

/** Square, mono, split button: [ LABEL | » ] */
export function Button({ href, children, variant = "solid", cell = true, className = "" }: BtnProps) {
  const styles = {
    solid: "bg-bone text-ink hover:bg-signal",
    outline: "border border-current/25 hover:bg-current/[0.06]",
    dark: "bg-ink text-bone hover:bg-signal hover:text-ink",
  }[variant];
  const divider = variant === "outline" ? "border-current/25" : "border-current/15";
  const cls = `group inline-flex h-12 items-stretch font-mono text-[12px] tracking-[0.12em] uppercase transition-colors duration-300 ${styles} ${className}`;
  const inner = (
    <>
      <span className="flex flex-1 items-center justify-center gap-2.5 px-5">{children}</span>
      {cell && (
        <span className={`grid w-12 place-items-center border-l ${divider}`} aria-hidden>
          <Chevrons />
        </span>
      )}
    </>
  );
  return isExternal(href) ? (
    <a href={href} className={cls} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener" } : {})}>
      {inner}
    </a>
  ) : (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}

export function Chevrons({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      className={`size-3.5 transition-transform duration-300 ease-out-expo group-hover:translate-x-0.5 ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <path d="m3 4 4 4-4 4M9 4l4 4-4 4" />
    </svg>
  );
}

/**
 * Section header: index chip + meta label on a hairline row,
 * then the title (and optional large counter) below.
 */
export function SectionHead({
  index,
  eyebrow,
  meta,
  title,
  intro,
  counter,
  action,
  id,
  light = false,
}: {
  /** Optional link/button shown under the intro. */
  action?: React.ReactNode;
  index: string;
  eyebrow: string;
  meta?: string;
  title: string;
  intro?: string;
  counter?: string;
  id?: string;
  light?: boolean;
}) {
  return (
    <header>
      <HeaderBar index={index} eyebrow={eyebrow} meta={meta} light={light} />
      <div className="mt-10 grid gap-6 md:mt-14 lg:grid-cols-12 lg:items-end">
        <h2 id={id} data-split className="h-section lg:col-span-8">
          <Accent text={title} split />
        </h2>
        {counter && (
          <span
            data-count={Number(counter)}
            className="hidden text-right text-[clamp(3rem,5vw,4.5rem)] leading-none font-medium tracking-[-0.05em] tabular-nums lg:col-span-4 lg:block"
          >
            {counter}
          </span>
        )}
        {intro && !counter && (
          <div data-reveal data-delay="0.15" className="max-w-md lg:col-span-4 lg:justify-self-end">
            <p className="text-[15px] leading-relaxed text-current/65">{intro}</p>
            {action && <div className="mt-6">{action}</div>}
          </div>
        )}
      </div>
      {intro && counter && (
        <p data-reveal data-delay="0.15" className="mt-6 max-w-xl text-[15px] leading-relaxed text-current/65">
          {intro}
        </p>
      )}
    </header>
  );
}

/** Index chip + meta label over a hairline that draws in on scroll. */
export function HeaderBar({
  index,
  eyebrow,
  meta,
  light = false,
}: {
  index: string;
  eyebrow: string;
  meta?: string;
  light?: boolean;
}) {
  return (
    <div className="relative flex items-center justify-between gap-4 pb-5">
      <span data-reveal className="chip">
        {index} / {eyebrow}
      </span>
      {meta && (
        <span data-reveal data-delay="0.1" className="label text-current/55">
          {meta}
        </span>
      )}
      <span aria-hidden data-draw className={`absolute inset-x-0 bottom-0 h-px ${light ? "bg-rule" : "bg-line"}`} />
    </div>
  );
}

export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <svg viewBox="0 0 24 24" aria-hidden className="size-[22px]">
        <circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" strokeWidth="2" />
        <circle cx="12" cy="12" r="3.75" className="fill-signal" />
      </svg>
      <span className="text-[18px] font-semibold tracking-[-0.03em] uppercase">Ordai</span>
    </span>
  );
}

/** Small corner ticks that frame an element like a viewfinder. */
export function CornerTicks({ className = "" }: { className?: string }) {
  const t = "absolute size-2.5 border-current/40";
  return (
    <span aria-hidden className={`pointer-events-none absolute inset-0 ${className}`}>
      <span className={`${t} top-0 left-0 border-t border-l`} />
      <span className={`${t} top-0 right-0 border-t border-r`} />
      <span className={`${t} bottom-0 left-0 border-b border-l`} />
      <span className={`${t} right-0 bottom-0 border-r border-b`} />
    </span>
  );
}
