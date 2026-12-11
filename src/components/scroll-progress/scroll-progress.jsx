import { useEffect, useState } from "react";
import "./scroll-progress.css";

function ScrollProgress() {
  const [progress, setProgress] = useState(0);
  const [isAtBottom, setIsAtBottom] = useState(false);

  useEffect(() => {
    let animationFrame = 0;

    const updateProgress = () => {
      if (animationFrame) {
        window.cancelAnimationFrame(animationFrame);
      }

      animationFrame = window.requestAnimationFrame(() => {
        const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
        const nextProgress =
          scrollableHeight > 0
            ? Math.round((window.scrollY / scrollableHeight) * 100)
            : 0;

        setProgress(Math.min(100, Math.max(0, nextProgress)));
        setIsAtBottom(scrollableHeight > 0 && window.scrollY >= scrollableHeight - 1);
        animationFrame = 0;
      });
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);

    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
      if (animationFrame) {
        window.cancelAnimationFrame(animationFrame);
      }
    };
  }, []);

  if (progress === 0) {
    return null;
  }

  return (
    <>
      {isAtBottom && (
        <button
          className="scroll-progress__top"
          type="button"
          aria-label="Scroll to top"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M12 19V5m-7 7 7-7 7 7" />
          </svg>
        </button>
      )}

      <div
        className="scroll-progress"
        role="progressbar"
        aria-label="Page scroll progress"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={progress}
        style={{ "--scroll-progress": `${progress}%` }}
      >
        <span>{progress}%</span>
      </div>
    </>
  );
}

export default ScrollProgress;
