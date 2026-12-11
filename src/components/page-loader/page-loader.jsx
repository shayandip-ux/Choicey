import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import logo from "../../assets/choicey-logo.webp";
import "./page-loader.css";

function PageLoader({ isVisible, progress, onProgressComplete, onComplete }) {
  const loaderRef = useRef(null);
  const ringRef = useRef(null);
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
          .fromTo(
            ".page-loader__brand",
            { autoAlpha: 0, y: -14 },
            { autoAlpha: 1, y: 0, duration: 0.55, ease: "power2.out" },
          )
          .fromTo(
            ".page-loader__copy > *",
            { autoAlpha: 0, y: 18 },
            { autoAlpha: 1, y: 0, duration: 0.55, stagger: 0.1, ease: "power3.out" },
            "-=0.25",
          )
          .fromTo(
            ".page-loader__ring",
            { autoAlpha: 0, scale: 0.82, rotation: -24 },
            { autoAlpha: 1, scale: 1, rotation: 0, duration: 0.75, ease: "back.out(1.5)" },
            "-=0.5",
          )
          .fromTo(
            ".page-loader__footer",
            { autoAlpha: 0, y: 8 },
            { autoAlpha: 1, y: 0, duration: 0.4, ease: "power2.out" },
            "-=0.35",
          );

        gsap.to(".page-loader__orb--mint", {
          x: 24,
          y: -18,
          duration: 5,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
        gsap.to(".page-loader__orb--peach", {
          x: -18,
          y: 16,
          duration: 5.5,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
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
          duration: 0.3,
          ease: "power2.in",
        })
        .to(loader, { yPercent: -105, autoAlpha: 0, duration: 0.8, ease: "power4.inOut" }, "-=0.02")
        .eventCallback("onComplete", onComplete);
    }, loader);

    return () => context.revert();
  }, [isVisible, onComplete]);

  useLayoutEffect(() => {
    const ring = ringRef.current;
    const number = progressNumberRef.current;
    const bar = progressBarRef.current;
    if (!isVisible || !ring || !number || !bar) return undefined;

    const currentValue = Number.parseFloat(number.textContent) || 0;
    const counter = { value: currentValue };
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) {
      number.textContent = `${progress}%`;
      ring.style.setProperty("--loader-progress", `${progress}%`);
      bar.style.transform = `scaleX(${progress / 100})`;
      if (progress === 100 && isVisible) onProgressComplete();
      return undefined;
    }

    const distance = Math.abs(progress - currentValue);
    const tween = gsap.to(counter, {
      value: progress,
      duration: progress === 100 ? Math.max(0.35, distance * 0.025) : Math.max(0.18, Math.min(0.5, distance * 0.012)),
      ease: "none",
      onUpdate: () => {
        const value = Math.round(counter.value);
        number.textContent = `${value}%`;
        ring.style.setProperty("--loader-progress", `${counter.value}%`);
        bar.style.transform = `scaleX(${counter.value / 100})`;
      },
      onComplete: () => {
        if (progress === 100 && isVisible) onProgressComplete();
      },
    });

    return () => tween.kill();
  }, [isVisible, onProgressComplete, progress]);

  return (
    <div
      className="page-loader"
      ref={loaderRef}
      aria-hidden={!isVisible}
      role="status"
      aria-label="Loading Choicey"
    >
      <div className="page-loader__ambient" aria-hidden="true">
        <span className="page-loader__orb page-loader__orb--mint" />
        <span className="page-loader__orb page-loader__orb--peach" />
        <span className="page-loader__grid" />
      </div>

      <div className="page-loader__frame">
        <header className="page-loader__brand">
          <div className="page-loader__logo-wrap">
            <img className="page-loader__logo" src={logo} alt="Choicey" />
          </div>
          <span className="page-loader__brand-label">
            <span />
            HEALTH COVER, MADE CLEARER
          </span>
        </header>

        <main className="page-loader__stage">
          <div className="page-loader__copy">
            <div className="page-loader__eyebrow">
              <span />
              A BETTER WAY TO COMPARE
            </div>
            <h1>
              Health cover,
              <br />
              <span>made clearer.</span>
            </h1>
            <p>We’re preparing your Choicey experience.</p>

            <div className="page-loader__bar-wrap">
              <div className="page-loader__bar-track">
                <span className="page-loader__bar-fill" ref={progressBarRef} />
              </div>
              <div className="page-loader__bar-labels">
                <span>LOADING YOUR EXPERIENCE</span>
                <span>PLEASE WAIT</span>
              </div>
            </div>
          </div>

          <div
            className="page-loader__ring"
            ref={ringRef}
            role="progressbar"
            aria-label="Page loading progress"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={progress}
          >
            <span className="page-loader__ring-number" ref={progressNumberRef}>
              0%
            </span>
            <span className="page-loader__ring-caption">LOADED</span>
          </div>
        </main>

        <footer className="page-loader__footer">
          <span>Thoughtful comparisons. Confident decisions.</span>
          <span className="page-loader__footer-mark" aria-hidden="true">✦</span>
        </footer>
      </div>
    </div>
  );
}

export default PageLoader;
