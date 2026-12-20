"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";

type Line = { who: "caller" | "agent"; text: string };

const script: Line[] = [
  { who: "caller", text: "Hi, is the 3-bedroom on your website still available?" },
  { who: "agent", text: "It is! Are you looking to rent or buy, and when would you like to move?" },
  { who: "caller", text: "Rent, ideally next month." },
  { who: "agent", text: "Great fit. I can book you a viewing Thursday at 10am or Saturday at 2pm." },
  { who: "caller", text: "Saturday works." },
  { who: "agent", text: "Booked. I've sent the details to your WhatsApp. See you Saturday!" },
];

const outcomes = ["Lead qualified", "Viewing booked", "CRM updated"];

export function LiveCall() {
  const reduce = useReducedMotion();
  // Always start at step 1 so the first client render matches the server HTML
  // (useReducedMotion() is null on the server). Reduced motion jumps to the end after mount.
  const [step, setStep] = useState(1);
  const [cycle, setCycle] = useState(0);

  useEffect(() => {
    const total = script.length + outcomes.length;
    if (reduce) {
      setStep(total);
      return;
    }
    const delay = step >= total ? 4200 : step >= script.length ? 550 : 1700;
    const t = setTimeout(() => {
      if (step >= total) {
        setCycle((c) => c + 1);
        setStep(1);
      } else setStep(step + 1);
    }, delay);
    return () => clearTimeout(t);
  }, [step, reduce]);

  const lines = script.slice(0, Math.min(step, script.length));
  const doneCount = Math.max(0, step - script.length);

  return (
    <figure
      className="relative w-full overflow-hidden border border-line bg-ink-2"
      aria-label="Example conversation between a customer and an Ordai AI agent"
    >
      {/* header */}
      <div className="flex items-center justify-between border-b border-line px-5 py-4">
        <div className="flex items-center gap-3">
          <span className="relative grid size-2.5 place-items-center">
            <span className="absolute size-2.5 animate-pulse-ring bg-signal" />
            <span className="size-2.5 bg-signal" />
          </span>
          <span className="font-mono text-[11px] tracking-[0.16em] text-bone-2 uppercase">Incoming call · 9:47 pm</span>
        </div>
        <Wave />
      </div>

      {/* transcript */}
      <div className="flex h-[340px] flex-col justify-end gap-2.5 overflow-hidden px-5 py-5 sm:h-[360px]">
        <AnimatePresence initial={false} mode="popLayout">
          {lines.map((l, i) => (
            <motion.div
              key={`${cycle}-${i}`}
              layout
              initial={{ opacity: 0, y: 14, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, transition: { duration: 0.35 } }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className={`max-w-[85%] px-4 py-2.5 text-[14px] leading-snug ${
                l.who === "agent"
                  ? "self-end bg-bone text-ink"
                  : "self-start border border-line bg-ink-3 text-bone-2"
              }`}
            >
              <span className="mb-0.5 block font-mono text-[10px] tracking-[0.14em] uppercase opacity-50">
                {l.who === "agent" ? "Ordai agent" : "Caller"}
              </span>
              {l.text}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* outcomes */}
      <div className="grid grid-cols-3 border-t border-line">
        {outcomes.map((o, i) => {
          const done = i < doneCount;
          return (
            <div
              key={o}
              className={`flex items-center gap-2 px-3 py-3.5 text-[11px] leading-tight transition-colors duration-500 sm:px-4 sm:text-[12px] ${
                i > 0 ? "border-l border-line" : ""
              } ${done ? "text-bone" : "text-mute/60"}`}
            >
              <span
                className={`grid size-4 shrink-0 place-items-center transition-all duration-500 ${
                  done ? "bg-signal text-ink" : "border border-line-2"
                }`}
              >
                {done && (
                  <svg viewBox="0 0 12 12" className="size-2.5" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="m2.5 6.2 2.3 2.3 4.7-5" />
                  </svg>
                )}
              </span>
              {o}
            </div>
          );
        })}
      </div>
      <figcaption className="sr-only">
        Illustrative example: an AI agent answers an after-hours call, qualifies the caller, books a viewing and logs it
        to the CRM.
      </figcaption>
    </figure>
  );
}

function Wave() {
  return (
    <span className="flex h-4 items-center gap-[3px]" aria-hidden>
      {[0.5, 0.9, 0.6, 1, 0.7, 0.4, 0.8].map((h, i) => (
        <motion.span
          key={i}
          className="w-[2px] bg-signal"
          initial={{ height: `${h * 100}%` }}
          animate={{ height: [`${h * 100}%`, `${(1.3 - h) * 100}%`, `${h * 100}%`] }}
          transition={{ duration: 1 + i * 0.12, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}
    </span>
  );
}
