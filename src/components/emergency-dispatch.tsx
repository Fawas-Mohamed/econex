import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ArrowRight, ShieldAlert } from "lucide-react";
import { clientConfig } from "../data/client-config";

type StatusPlacement = { left: number; top: number; width: number };

export function EmergencyDispatch() {
  const [open, setOpen] = useState(false);
  const [placement, setPlacement] = useState<StatusPlacement | null>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const dismiss = () => {
      setOpen(false);
      setPlacement(null);
    };
    window.addEventListener("resize", dismiss);
    window.addEventListener("scroll", dismiss, true);
    return () => {
      window.removeEventListener("resize", dismiss);
      window.removeEventListener("scroll", dismiss, true);
    };
  }, [open]);

  function toggleStatus() {
    if (open) {
      setOpen(false);
      setPlacement(null);
      return;
    }

    const bounds = buttonRef.current?.getBoundingClientRect();
    if (!bounds) return;

    const viewportWidth = window.innerWidth;
    const maxWidth = Math.min(340, viewportWidth - 32);
    const rightSpace = viewportWidth - bounds.right - 28;
    const leftSpace = bounds.left - 28;
    if (rightSpace >= 240) {
      setPlacement({
        left: bounds.right + 12,
        top: bounds.top,
        width: Math.min(maxWidth, rightSpace),
      });
    } else if (leftSpace >= 240) {
      const width = Math.min(maxWidth, leftSpace);
      setPlacement({ left: bounds.left - width - 12, top: bounds.top, width });
    } else {
      const top =
        bounds.bottom + 76 <= window.innerHeight - 16
          ? bounds.bottom + 8
          : Math.max(16, bounds.top - 76);
      setPlacement({ left: 16, top, width: maxWidth });
    }
    setOpen(true);
  }

  return (
    <div className="emergency-dispatch-wrap">
      <button
        ref={buttonRef}
        type="button"
        className="home-service-emergency"
        aria-expanded={open}
        aria-controls="emergency-dispatch-status"
        onClick={toggleStatus}
      >
        <span className="home-service-emergency-icon">
          <ShieldAlert size={20} aria-hidden="true" />
        </span>
        <span>
          <small>Emergency Dispatch</small>
          <strong>Phone details</strong>
        </span>
        <ArrowRight size={18} aria-hidden="true" />
      </button>
      {open &&
        placement &&
        createPortal(
          <p
            id="emergency-dispatch-status"
            className="emergency-dispatch-status"
            role="status"
            style={{ left: placement.left, top: placement.top, width: placement.width }}
          >
            {clientConfig.emergencyDispatchPhone ? (
              <a href={`tel:${clientConfig.emergencyDispatchPhone}`}>
                {clientConfig.emergencyDispatchPhone}
              </a>
            ) : (
              "Emergency phone number awaiting confirmation."
            )}
          </p>,
          document.body,
        )}
    </div>
  );
}
