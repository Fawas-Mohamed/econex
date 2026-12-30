import { useEffect, useRef } from "react";
import { CheckCircle2 } from "lucide-react";
import { prototypeCompletionMessage } from "../data/client-config";

export function PrototypeConfirmation({
  onRestart,
  restartLabel = "Start again",
}: {
  onRestart: () => void;
  restartLabel?: string;
}) {
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    const target = heading.current;
    target?.focus({ preventScroll: true });
    target?.scrollIntoView?.({ block: "center", behavior: "instant" });
  }, []);

  return (
    <section className="form-panel success-panel prototype-confirmation" role="status">
      <CheckCircle2 size={44} aria-hidden="true" />
      <h2 ref={heading} tabIndex={-1}>
        Demonstration complete
      </h2>
      <p>{prototypeCompletionMessage}</p>
      <button type="button" className="button outline" onClick={onRestart}>
        {restartLabel}
      </button>
    </section>
  );
}
