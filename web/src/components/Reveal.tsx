/**
 * Scroll-reveal wrapper. Server-rendered content is always present and visible
 * without JS. The inline script below marks <html> with `.js` (motion allowed)
 * so CSS can pre-hide [data-reveal] before first paint; ScrollFX (Motion) then
 * animates each element in when it enters the viewport.
 */
export function Reveal({
  children,
  delay = 0,
  className,
  as: Tag = "div",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "li" | "article" | "p";
}) {
  return (
    <Tag data-reveal="" data-delay={delay || undefined} className={className}>
      {children}
    </Tag>
  );
}

/**
 * Inline <head> script, runs before paint. Opts into motion only when the
 * visitor allows it; if ScrollFX never mounts (JS error, blocked bundle), the
 * failsafe drops `.js` after 4s so nothing stays hidden.
 */
export const revealScript = `(function(){var d=document.documentElement;if(!window.matchMedia||matchMedia('(prefers-reduced-motion: reduce)').matches||!('IntersectionObserver' in window))return;d.classList.add('js');setTimeout(function(){if(!d.classList.contains('fx-ready'))d.classList.remove('js')},4000)})();`;
