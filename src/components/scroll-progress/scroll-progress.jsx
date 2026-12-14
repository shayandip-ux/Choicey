import { useEffect, useState } from "react";
import pregnancyIcon from "../../assets/quiz-pregnancy.png";
import jointReplacementsIcon from "../../assets/quiz-joint-replacements.png";
import cataractsIcon from "../../assets/quiz-cataracts.png";
import dialysisIcon from "../../assets/quiz-dialysis.png";
import weightLossSurgeryIcon from "../../assets/quiz-weight-loss-surgery.png";
import heartIcon from "../../assets/quiz-heart.png";
import psychiatricInHospitalIcon from "../../assets/quiz-psychiatric-in-hospital.png";
import noneOfTheseIcon from "../../assets/quiz-none-of-these.png";
import "./scroll-progress.css";

const progressIcons = [
  pregnancyIcon,
  jointReplacementsIcon,
  cataractsIcon,
  dialysisIcon,
  weightLossSurgeryIcon,
  heartIcon,
  psychiatricInHospitalIcon,
  noneOfTheseIcon,
];

function ScrollProgress() {
  const [progress, setProgress] = useState(0);
  const [hasScrolled, setHasScrolled] = useState(false);
  const [showScrollToTop, setShowScrollToTop] = useState(false);

  useEffect(() => {
    let animationFrame = 0;

    const updateProgress = () => {
      if (animationFrame) {
        window.cancelAnimationFrame(animationFrame);
      }

      animationFrame = window.requestAnimationFrame(() => {
        const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
        const isAtPageBottom = scrollableHeight > 0 && window.scrollY >= scrollableHeight - 1;
        const nextProgress = isAtPageBottom
          ? 100
          : scrollableHeight > 0
            ? (window.scrollY / scrollableHeight) * 100
            : 0;

        setProgress(Math.min(100, Math.max(0, nextProgress)));
        setHasScrolled(window.scrollY > 0);
        setShowScrollToTop(isAtPageBottom);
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

  const iconIndex = Math.min(progressIcons.length - 1, Math.floor(progress / (100 / progressIcons.length)));

  if (!hasScrolled) {
    return null;
  }

  return (
    <>
      {showScrollToTop && (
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
        aria-valuenow={Math.floor(progress)}
        style={{ "--scroll-progress": `${progress}%` }}
      >
        <img className="scroll-progress__icon" src={progressIcons[iconIndex]} alt="" />
      </div>
    </>
  );
}

export default ScrollProgress;
