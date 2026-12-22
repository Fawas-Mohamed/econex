import { CheckCircle2 } from "lucide-react";
import { prototypeCompletionMessage } from "../data/client-config";

export function PrototypeConfirmation({
  onRestart,
  restartLabel = "Start again",
}: {
  onRestart: () => void;
  restartLabel?: string;
}) {
  return (
    <section className="form-panel success-panel prototype-confirmation" role="status">
      <CheckCircle2 size={44} aria-hidden="true" />
      <h2>Demonstration complete</h2>
      <p>{prototypeCompletionMessage}</p>
      <button type="button" className="button outline" onClick={onRestart}>
        {restartLabel}
      </button>
    </section>
  );
}
