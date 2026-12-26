import { Fragment } from "react";

/** Strip *accent* markers for plain-text contexts (meta tags, JSON-LD). */
export function plain(s: string) {
  return s.replace(/\*/g, "");
}

/** Wrap each word in a mask + inner span so it can rise in on scroll (see ScrollFX). */
function words(s: string) {
  return s.split(/(\s+)/).map((w, i) =>
    /^\s+$/.test(w) || w === "" ? (
      w
    ) : (
      <span key={i} className="split-w">
        <span className="split-i">{w}</span>
      </span>
    ),
  );
}

/**
 * Render "*words*" as muted second-tone accent spans.
 * With `split`, every word is wrapped for the word-by-word heading reveal.
 */
export function Accent({ text, split = false }: { text: string; split?: boolean }) {
  const parts = text.split(/(\*[^*]+\*)/g).filter(Boolean);
  return (
    <>
      {parts.map((p, i) => {
        const isAccent = p.startsWith("*") && p.endsWith("*");
        const content = isAccent ? p.slice(1, -1) : p;
        const body = split ? words(content) : content;
        return isAccent ? (
          <span key={i} className="accent">
            {body}
          </span>
        ) : (
          <Fragment key={i}>{body}</Fragment>
        );
      })}
    </>
  );
}
