"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { config, hero, nav } from "@/content/site";
import { Button, Logo } from "./ui";

export function Nav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const current = (href: string) => (href === pathname ? "page" : undefined);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  // The menu only exists below lg; close it (and release the scroll lock) when the viewport grows past it.
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = (e: MediaQueryListEvent) => e.matches && setOpen(false);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return (
    <header className="panel sticky top-0 z-50">
      <nav className="grid h-16 grid-cols-[1fr_auto_1fr] items-center px-3 sm:px-5" aria-label="Main">
        <ul className="hidden items-center gap-6 lg:flex">
          {nav.map((n) => (
            <li key={n.href}>
              <Link
                href={n.href}
                aria-current={current(n.href)}
                className="label text-bone/70 transition-colors hover:text-bone aria-[current=page]:text-signal"
              >
                {n.label}
              </Link>
            </li>
          ))}
        </ul>
        <Link
          href="/#top"
          aria-label={`${config.name} home`}
          onClick={() => setOpen(false)}
          className="col-start-1 justify-self-start lg:col-start-2 lg:justify-self-center"
        >
          <Logo />
        </Link>
        <div className="col-start-3 flex justify-end">
          <div className="hidden lg:block">
            <Button href={config.bookingUrl} variant="outline" className="!h-10 bg-ink-3">
              {hero.primaryCta}
            </Button>
          </div>
          <button
            type="button"
            className="label flex h-10 items-center gap-3 border border-line-2 px-4 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? "Close" : "Menu"}
            <span aria-hidden className="relative block h-2.5 w-3.5">
              <span
                className={`absolute left-0 h-px w-full bg-bone transition-transform ${open ? "top-1 rotate-45" : "top-0"}`}
              />
              <span
                className={`absolute left-0 h-px w-full bg-bone transition-transform ${open ? "top-1 -rotate-45" : "top-2"}`}
              />
            </span>
          </button>
        </div>
      </nav>

      <div
        id="mobile-menu"
        inert={!open}
        className={`overflow-hidden border-line transition-[max-height,opacity] duration-500 ease-out-expo lg:hidden ${
          open ? "max-h-[100svh] border-t opacity-100" : "pointer-events-none max-h-0 opacity-0"
        }`}
      >
        <div className="flex h-[calc(100svh-6rem)] flex-col justify-between px-3 pt-2 pb-6 sm:px-5">
          <ul>
            {nav.map((n, i) => (
              <li key={n.href} className="border-b border-line">
                <Link
                  href={n.href}
                  aria-current={current(n.href)}
                  onClick={() => setOpen(false)}
                  className="flex items-baseline gap-4 py-5 text-3xl font-medium tracking-[-0.03em]"
                >
                  <span className="label text-mute">0{i + 1}</span>
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
          <Button href={config.bookingUrl} className="w-full">
            {hero.primaryCta}
          </Button>
        </div>
      </div>
    </header>
  );
}
