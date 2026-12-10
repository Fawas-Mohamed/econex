import { useEffect, useRef, useState, type RefObject } from "react";

type ScrollStepState = {
  step: number;
  progress: number;
};

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

export function useScrollSteps(wrapperRef: RefObject<HTMLElement | null>, stepCount: number) {
  const [state, setState] = useState<ScrollStepState>({ step: 0, progress: 0 });
  const currentStep = useRef(0);
  const currentProgress = useRef(0);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      const wrapper = wrapperRef.current;
      if (!wrapper) return;

      const rect = wrapper.getBoundingClientRect();
      const travel = Math.max(1, rect.height - window.innerHeight);
      const progress = clamp(-rect.top / travel, 0, 1);
      const roundedProgress = Math.round(progress * 100) / 100;
      const desiredStep = Math.round(progress * (stepCount - 1));
      let nextStep = currentStep.current;

      if (progress <= 0) {
        nextStep = 0;
      } else if (progress >= 1) {
        nextStep = stepCount - 1;
      } else if (desiredStep > nextStep) {
        while (nextStep < desiredStep && progress >= (nextStep + 1) / (stepCount - 1) + 0.08) {
          nextStep += 1;
        }
      } else if (desiredStep < nextStep) {
        while (nextStep > desiredStep && progress <= nextStep / (stepCount - 1) - 0.08) {
          nextStep -= 1;
        }
      }

      if (nextStep === currentStep.current && roundedProgress === currentProgress.current) {
        return;
      }

      currentStep.current = nextStep;
      currentProgress.current = roundedProgress;
      setState({ step: nextStep, progress: roundedProgress });
    };
    const schedule = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        update();
      });
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [stepCount, wrapperRef]);

  return state;
}
