import { useCallback, useEffect, useRef } from "react";
import "./scrollreveal.css";

function ScrollReveal({ children, enabled = true, onReveal, replayOnEnter = false }) {
  const revealRef = useRef(null);
  const hasReportedRevealRef = useRef(false);
  const reportReveal = useCallback(() => {
    if (hasReportedRevealRef.current) return;
    hasReportedRevealRef.current = true;
    onReveal?.();
  }, [onReveal]);

  useEffect(() => {
    if (!enabled) return undefined;

    const element = revealRef.current;

    if (!element) return undefined;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!("IntersectionObserver" in window)) {
      element.classList.add("scroll-reveal--visible");
      if (prefersReducedMotion) {
        const revealFrame = window.requestAnimationFrame(reportReveal);
        return () => window.cancelAnimationFrame(revealFrame);
      }
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          element.classList.add("scroll-reveal--visible");
          if (!replayOnEnter) observer.unobserve(element);
          if (prefersReducedMotion) reportReveal();
        } else if (replayOnEnter) {
          element.classList.remove("scroll-reveal--visible");
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -8% 0px" },
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, [enabled, replayOnEnter, reportReveal]);

  const handleTransitionEnd = (event) => {
    if (event.target === event.currentTarget && event.propertyName === "opacity") {
      reportReveal();
    }
  };

  return (
    <div className="scroll-reveal" ref={revealRef} onTransitionEnd={handleTransitionEnd}>
      {children}
    </div>
  );
}

export default ScrollReveal;
