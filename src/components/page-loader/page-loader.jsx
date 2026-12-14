import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import logo from "../../assets/choicey-logo.webp";
import "./page-loader.css";

function PageLoader({ isVisible, progress, onProgressComplete, onComplete }) {
  const loaderRef = useRef(null);
  const heartRef = useRef(null);
  const progressNumberRef = useRef(null);
  const progressBarRef = useRef(null);

  useLayoutEffect(() => {
    const loader = loaderRef.current;
    if (!loader) return undefined;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const context = gsap.context(() => {
      if (isVisible) {
        gsap.set(loader, { yPercent: 0, autoAlpha: 1 });
        if (prefersReducedMotion) return;

        gsap
          .timeline()
          .fromTo(".page-loader__brand", { autoAlpha: 0, y: -10 }, { autoAlpha: 1, y: 0, duration: 0.6 })
          .fromTo(".page-loader__copy > *", { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.65, stagger: 0.1 }, "-=0.22")
          .fromTo(".page-loader__heart", { autoAlpha: 0, scale: 0.94 }, { autoAlpha: 1, scale: 1, duration: 0.8, ease: "power2.out" }, "-=0.48");
        return;
      }

      if (prefersReducedMotion) {
        gsap.set(loader, { autoAlpha: 0 });
        onComplete();
        return;
      }

      gsap
        .timeline()
        .to(".page-loader__frame", {
          autoAlpha: 0,
          y: -18,
          duration: 0.45,
          ease: "power2.in",
        })
        .to(loader, { yPercent: -105, autoAlpha: 0, duration: 1.1, ease: "power4.inOut" }, "-=0.02")
        .eventCallback("onComplete", onComplete);
    }, loader);

    return () => context.revert();
  }, [isVisible, onComplete]);

  useLayoutEffect(() => {
    const heart = heartRef.current;
    const number = progressNumberRef.current;
    const bar = progressBarRef.current;
    if (!isVisible || !heart || !number || !bar) return undefined;

    const currentValue = Number(heart.style.getPropertyValue("--loader-progress"));
    const counter = { value: currentValue };
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) {
      number.textContent = `${progress}%`;
      heart.style.setProperty("--loader-progress", progress);
      bar.style.transform = `scaleX(${progress / 100})`;
      if (progress === 100 && isVisible) onProgressComplete();
      return undefined;
    }

    const distance = Math.abs(progress - currentValue);
    const duration = progress === 100
      ? Math.max(1.4, distance * 0.038)
      : Math.max(0.24, Math.min(0.75, distance * 0.018));
    const tween = gsap.to(counter, {
      value: progress,
      duration,
      ease: "none",
      onUpdate: () => {
        const value = Math.round(counter.value);
        number.textContent = `${value}%`;
        heart.style.setProperty("--loader-progress", counter.value);
        bar.style.transform = `scaleX(${counter.value / 100})`;
      },
      onComplete: () => {
        if (progress === 100 && isVisible) onProgressComplete();
      },
    });

    return () => tween.kill();
  }, [isVisible, onProgressComplete, progress]);

  return (
    <div className="page-loader" ref={loaderRef} aria-hidden={!isVisible} role="status" aria-label="Loading Choicey">
      <div className="page-loader__frame">
        <header className="page-loader__brand">
          <img className="page-loader__logo" src={logo} alt="Choicey" />
        </header>

        <div className="page-loader__stage">
          <div className="page-loader__copy">
            <h1>
              Life insurance,
              <em>made clearer.</em>
            </h1>
            <p>Explore cover for the people who count on you.</p>

            <div className="page-loader__bar-wrap" role="progressbar" aria-label="Loading Choicey" aria-valuemin={0} aria-valuemax={100} aria-valuenow={progress}>
              <div className="page-loader__bar-labels" aria-hidden="true">
                <span>Loading Choicey</span>
                <span className="page-loader__progress-number" ref={progressNumberRef}>0%</span>
              </div>
              <div className="page-loader__bar-track" aria-hidden="true">
                <span className="page-loader__bar-fill" ref={progressBarRef} />
              </div>
            </div>
          </div>

          <div className="page-loader__heart" ref={heartRef} aria-hidden="true">
            <div className="page-loader__heart-art" aria-hidden="true">
              <svg className="page-loader__heart-vessels" viewBox="0 0 1184 1328" preserveAspectRatio="none">
                <path pathLength="1" d="M720 551 C694 580 735 604 707 649 S681 727 667 787 S646 865 632 915 S607 1015 582 1054 S530 1143 545 1215" />
                <path pathLength="1" d="M772 566 C742 598 719 635 742 670 S806 716 820 757 S854 827 848 904" />
                <path pathLength="1" d="M523 468 C507 504 475 515 452 526 S418 566 399 590 S320 652 284 697 S254 793 253 824" />
                <path pathLength="1" d="M684 727 C662 745 625 750 596 757 S553 772 526 805" />
                <path pathLength="1" d="M629 934 C650 953 692 979 704 1006 S713 1065 737 1081" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PageLoader;
