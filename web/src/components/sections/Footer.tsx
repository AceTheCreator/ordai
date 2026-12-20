import Link from "next/link";
import { config, nav, services } from "@/content/site";
import { ThemeToggle } from "../ThemeToggle";
import { Logo } from "../ui";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="panel overflow-hidden">
      <div className="grid border-b border-line md:grid-cols-12">
        <div className="border-b border-line p-5 sm:p-8 md:col-span-5 md:border-r md:border-b-0">
          <Logo />
          <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-bone/60">
            An AI agency. We design, build and run AI agents and automation for growing businesses.
          </p>
          <a
            href={`mailto:${config.email}`}
            className="label mt-8 inline-flex border border-line-2 px-3 py-2.5 transition-colors hover:border-signal hover:text-signal"
          >
            {config.email}
          </a>
        </div>
        <nav className="border-b border-line p-5 sm:p-8 md:col-span-4 md:border-r md:border-b-0" aria-label="Services">
          <p className="label text-bone/40">Services</p>
          <ul className="mt-5 space-y-3 text-[15px] text-bone/75">
            {services.items.map((s) => (
              <li key={s.n}>
                <Link href="/#services" className="transition-colors hover:text-bone">
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav className="p-5 sm:p-8 md:col-span-3" aria-label="Company">
          <p className="label text-bone/40">Company</p>
          <ul className="mt-5 space-y-3 text-[15px] text-bone/75">
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="transition-colors hover:text-bone">
                  {n.label}
                </Link>
              </li>
            ))}
            {config.socials.map((s) => (
              <li key={s.href}>
                <a href={s.href} target="_blank" rel="noopener" className="transition-colors hover:text-bone">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <p
        aria-hidden
        data-slide
        className="px-3 pt-6 text-[clamp(4.5rem,21vw,19rem)] leading-[0.78] font-semibold tracking-[-0.07em] text-bone/[0.07] uppercase select-none"
      >
        Ordai
      </p>
      <div className="label flex flex-col justify-between gap-4 border-t border-line px-5 py-5 text-bone/40 sm:flex-row sm:items-center sm:px-8">
        <p>
          © {year} {config.name}. All rights reserved.
        </p>
        <div className="flex items-center justify-between gap-6 sm:justify-end">
          <ThemeToggle />
          <a href="#top" className="transition-colors hover:text-bone">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
