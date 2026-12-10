import { useEffect, useRef, useState, type ReactNode } from "react";

export function LegalReading({ children }: { children: ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [items, setItems] = useState<Array<{ id: string; label: string }>>([]);
  const [active, setActive] = useState("");
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const headings = [...root.querySelectorAll<HTMLHeadingElement>("h2")];
    const next = headings.map((heading, index) => {
      const id = heading.id || `legal-heading-${index}`;
      heading.id = id;
      return { id, label: heading.textContent ?? "" };
    });
    setItems(next);
    setActive(next[0]?.id ?? "");

    const update = () => {
      const rect = root.getBoundingClientRect();
      const available = Math.max(1, root.scrollHeight - window.innerHeight);
      setProgress(Math.max(0, Math.min(1, -rect.top / available)));
      const threshold = window.innerHeight * 0.32;
      let current = next[0]?.id ?? "";
      for (const heading of headings) {
        if (heading.getBoundingClientRect().top <= threshold) current = heading.id;
      }
      setActive(current);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const goTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
      block: "start",
    });
  };

  return (
    <div ref={rootRef} className="legal-reading">
      <div className="legal-reading-progress" aria-hidden="true">
        <span style={{ transform: `scaleX(${progress})` }} />
      </div>
      <aside className="legal-toc">
        <strong>On this page</strong>
        <nav aria-label="Table of contents">
          {items.map((item) => (
            <button
              type="button"
              key={item.id}
              aria-current={active === item.id ? "location" : undefined}
              onClick={() => goTo(item.id)}
            >
              {item.label}
            </button>
          ))}
        </nav>
      </aside>
      <details className="legal-toc-mobile">
        <summary>On this page</summary>
        <nav aria-label="Table of contents">
          {items.map((item) => (
            <button type="button" key={item.id} onClick={() => goTo(item.id)}>
              {item.label}
            </button>
          ))}
        </nav>
      </details>
      <article className="legal-content">{children}</article>
    </div>
  );
}
