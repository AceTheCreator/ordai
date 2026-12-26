"use client";

import Lenis from "lenis";
import { animate, inView, scroll, stagger } from "motion";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

const EASE = [0.16, 1, 0.3, 1] as const;
/** Trigger a little before the element is fully on screen. */
const ENTER = { margin: "0px 0px -8% 0px" } as const;

/**
 * Page-wide scroll choreography, driven by data attributes in the markup:
 *
 *   [data-reveal]        fade + rise on enter (optional data-delay, seconds)
 *   [data-split]         heading whose .split-i words rise in, staggered
 *   [data-draw]          hairline that draws left → right
 *   [data-count="4"]     number that counts up on enter
 *   [data-parallax="20"] scroll-linked drift of ±N px while in view
 *   [data-drift="60"]    hero content that drifts up N px as you scroll away
 *   [data-slide]         footer wordmark sliding in as the page ends
 *   main > section       panels ease from 96% to full scale as they arrive
 *
 * Does nothing unless the inline head script set `.js` on <html>, which it
 * only does when the visitor has not asked for reduced motion.
 */
export function ScrollFX() {
  // Re-run per route: client-side navigation renders new [data-reveal] etc. that
  // the CSS pre-hides, so each page needs its own observers.
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    if (!root.classList.contains("js")) return;

    const stops: VoidFunction[] = [];
    const all = <T extends Element = HTMLElement>(sel: string) => Array.from(document.querySelectorAll<T & HTMLElement>(sel));

    // Smooth, inertial scrolling. Anchor links glide; Lenis honours the CSS
    // scroll-padding-top on <html>, so they clear the sticky nav like native jumps.
    const lenis = new Lenis({ autoRaf: true, anchors: true });
    stops.push(() => lenis.destroy());

    root.classList.add("fx-ready");

    for (const el of all("[data-reveal]")) {
      stops.push(
        inView(
          el,
          () => {
            animate(el, { opacity: [0, 1], y: [28, 0] }, { duration: 0.9, delay: Number(el.dataset.delay ?? 0), ease: EASE });
          },
          ENTER,
        ),
      );
    }

    for (const el of all("[data-split]")) {
      stops.push(
        inView(
          el,
          () => {
            animate(el.querySelectorAll(".split-i"), { y: ["105%", "0%"] }, { duration: 0.9, delay: stagger(0.035), ease: EASE });
          },
          ENTER,
        ),
      );
    }

    for (const el of all("[data-draw]")) {
      stops.push(inView(el, () => void animate(el, { scaleX: [0, 1] }, { duration: 1.4, ease: EASE }), ENTER));
    }

    for (const el of all("[data-count]")) {
      const to = Number(el.dataset.count);
      stops.push(
        inView(
          el,
          () => {
            animate(0, to, {
              duration: 1.2,
              ease: EASE,
              onUpdate: (v) => (el.textContent = String(Math.round(v)).padStart(2, "0")),
            });
          },
          ENTER,
        ),
      );
    }

    for (const el of all("[data-parallax]")) {
      const v = Number(el.dataset.parallax);
      stops.push(scroll(animate(el, { y: [v, -v] }, { ease: "linear" }), { target: el, offset: ["start end", "end start"] }));
    }

    const hero = document.getElementById("top");
    if (hero) {
      for (const el of all("[data-drift]")) {
        const v = Number(el.dataset.drift);
        stops.push(scroll(animate(el, { y: [0, -v] }, { ease: "linear" }), { target: hero, offset: ["start start", "end start"] }));
      }
    }

    for (const el of all("[data-slide]")) {
      stops.push(scroll(animate(el, { x: ["-14%", "0%"] }, { ease: "linear" }), { target: el, offset: ["start end", "end end"] }));
    }

    // Panels after the hero settle into place as they scroll up into view.
    for (const el of all("main > section:not(:first-child), footer.panel")) {
      // Scale from the top edge so the panel's top stays where layout puts it:
      // anchor targets (Lenis measures getBoundingClientRect) stay exact.
      el.style.transformOrigin = "50% 0%";
      stops.push(scroll(animate(el, { scale: [0.96, 1] }, { ease: "linear" }), { target: el, offset: ["start end", "start 0.6"] }));
    }

    return () => {
      stops.forEach((stop) => stop());
      root.classList.remove("fx-ready");
    };
  }, [pathname]);

  return null;
}
