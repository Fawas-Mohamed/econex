import { useEffect, useRef, useState, type RefObject } from "react";

export function useScrollSteps(
  wrapperRef: RefObject<HTMLElement | null>,
  stepCount: number,
  enabled = true,
) {
  const [step, setStep] = useState(0);
  const progress = useRef(0);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    if (!enabled || !wrapper || typeof IntersectionObserver === "undefined") return;

    const sentinels = Array.from(wrapper.querySelectorAll<HTMLElement>("[data-scroll-step]")).sort(
      (a, b) => Number(a.dataset.scrollStep) - Number(b.dataset.scrollStep),
    );
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting);
        const active = visible.sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (!active) return;
        const nextStep = Number((active.target as HTMLElement).dataset.scrollStep);
        if (Number.isInteger(nextStep) && nextStep >= 0 && nextStep < stepCount) {
          setStep(nextStep);
        }
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: [0, 0.01, 0.25, 0.5, 0.75, 1] },
    );
    sentinels.forEach((sentinel) => observer.observe(sentinel));

    let frame = 0;
    const updateProgress = () => {
      const rect = wrapper.getBoundingClientRect();
      const travel = Math.max(1, rect.height - window.innerHeight);
      progress.current = Math.min(1, Math.max(0, -rect.top / travel));
      wrapper.style.setProperty("--tour-progress", String(progress.current));
      frame = 0;
    };
    const scheduleProgress = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(updateProgress);
    };
    updateProgress();
    window.addEventListener("scroll", scheduleProgress, { passive: true });
    window.addEventListener("resize", scheduleProgress);

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", scheduleProgress);
      window.removeEventListener("resize", scheduleProgress);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [enabled, stepCount, wrapperRef]);

  return { step, progress: progress.current };
}
