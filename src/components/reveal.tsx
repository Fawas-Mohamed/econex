import {
  Children,
  cloneElement,
  createElement,
  isValidElement,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactElement,
  type ReactNode,
  type RefObject,
} from "react";

type RevealVariant = "up" | "fade" | "left" | "right" | "scale";

type RevealOptions = {
  threshold?: number;
  rootMargin?: string;
  onReveal?: () => void;
};

export function useReveal<T extends HTMLElement = HTMLElement>(
  options: RevealOptions = {},
): RefObject<T | null> {
  const ref = useRef<T>(null);
  const callbackRef = useRef(options.onReveal);
  callbackRef.current = options.onReveal;

  useEffect(() => {
    document.documentElement.classList.add("js-motion");

    const element = ref.current;
    if (!element) return;

    const reveal = () => {
      if (element.classList.contains("is-revealed")) return;

      element.classList.add("is-revealed");
      callbackRef.current?.();

      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reducedMotion) return;

      element.classList.add("is-animating");
      let timeout = 0;
      const finish = () => {
        window.clearTimeout(timeout);
        element.classList.remove("is-animating");
      };
      timeout = window.setTimeout(finish, 1100);
      element.addEventListener("transitionend", finish, { once: true });
    };

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion || typeof IntersectionObserver === "undefined") {
      reveal();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          reveal();
          observer.disconnect();
        }
      },
      {
        threshold: options.threshold ?? 0.15,
        rootMargin: options.rootMargin ?? "0px 0px -8% 0px",
      },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [options.rootMargin, options.threshold]);

  return ref;
}

type RevealProps = {
  as?: React.ElementType;
  variant?: RevealVariant;
  delay?: number;
  threshold?: number;
  rootMargin?: string;
  className?: string;
  children?: ReactNode;
  style?: CSSProperties;
  [key: string]: unknown;
};

export function Reveal({
  as = "div",
  variant = "up",
  delay = 0,
  threshold,
  rootMargin,
  className = "",
  children,
  style,
  ...props
}: RevealProps) {
  const ref = useReveal<HTMLElement>({ threshold, rootMargin });
  const inheritedDelay = (style as (CSSProperties & Record<string, string | number>) | undefined)?.[
    "--reveal-delay"
  ];
  const revealStyle = {
    ...style,
    "--reveal-delay": inheritedDelay ? `calc(${inheritedDelay} + ${delay}ms)` : `${delay}ms`,
  } as CSSProperties;

  return createElement(
    as,
    {
      ...props,
      ref,
      className: `reveal reveal-${variant}${className ? ` ${className}` : ""}`,
      style: revealStyle,
    },
    children,
  );
}

export function RevealGroup({
  stagger = 80,
  children,
  className = "",
}: {
  stagger?: number;
  children: ReactNode;
  className?: string;
}) {
  const childArray = Children.toArray(children);
  const groupStyle = {
    "--reveal-stagger": `${stagger}ms`,
  } as CSSProperties;

  return (
    <div className={`reveal-group${className ? ` ${className}` : ""}`} style={groupStyle}>
      {childArray.map((child, index) => {
        if (!isValidElement(child)) return child;
        const childProps = child.props as { style?: CSSProperties };
        return cloneElement(child as ReactElement<{ style?: CSSProperties }>, {
          style: {
            ...childProps.style,
            "--reveal-index": index,
            "--reveal-delay": `${Math.min(index, 7) * stagger}ms`,
          } as CSSProperties,
        });
      })}
    </div>
  );
}

export function useCountUp(
  target: number,
  { duration = 1400, start = false }: { duration?: number; start?: boolean } = {},
) {
  const [value, setValue] = useState(target);

  useEffect(() => {
    if (!start || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setValue(target);
      return;
    }

    setValue(0);
    let frame = 0;
    let startTime: number | undefined;

    const tick = (timestamp: number) => {
      if (startTime === undefined) {
        startTime = timestamp;
        frame = window.requestAnimationFrame(tick);
        return;
      }

      const progress = Math.min(1, (timestamp - startTime) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(target * eased));

      if (progress < 1) {
        frame = window.requestAnimationFrame(tick);
      }
    };

    frame = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frame);
  }, [duration, start, target]);

  return value;
}
