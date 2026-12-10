import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  ArrowLeft,
  Check,
  CheckCircle2,
  Home,
  Building2,
  Boxes,
  Upload,
} from "lucide-react";
import { services, districts } from "../data/content";
import { bookingSteps, bookingSchema, validateAttachments } from "../lib/form-validation";
type BookingData = {
  service: string;
  property: string;
  description: string;
  district: string;
  address: string;
  date: string;
  time: string;
  name: string;
  phone: string;
  email: string;
  consent: boolean;
};
const labels = [
  "Choose service",
  "Property type",
  "Describe the issue",
  "Location",
  "Preferred date",
  "Your details",
  "Review request",
];
type Preview = { name: string; url: string };
export function BookingWizard({ initialService }: { initialService: string }) {
  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState<"forward" | "back">("forward");
  const [data, setData] = useState<BookingData>({
    service: services.some((s) => s.slug === initialService) ? initialService : "",
    property: "",
    description: "",
    district: "",
    address: "",
    date: "",
    time: "",
    name: "",
    phone: "",
    email: "",
    consent: false,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [images, setImages] = useState<Preview[]>([]);
  const [fileError, setFileError] = useState("");
  const [reference, setReference] = useState("");
  const previews = useRef<Preview[]>([]);
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    previews.current = images;
  }, [images]);
  useEffect(() => () => previews.current.forEach((i) => URL.revokeObjectURL(i.url)), []);
  function update<K extends keyof BookingData>(key: K, value: BookingData[K]) {
    setData((d) => ({ ...d, [key]: value }));
    setErrors((e) => {
      const next = { ...e };
      delete next[key];
      return next;
    });
  }
  function next() {
    const result = (step === 6 ? bookingSchema : bookingSteps[step]!).safeParse(data);
    if (!result.success) {
      const e: Record<string, string> = {};
      for (const i of result.error.issues) e[String(i.path[0])] = i.message;
      setErrors(e);
      return;
    }
    setErrors({});
    if (step === 6) {
      setReference(`DEMO-${Date.now().toString(36).toUpperCase()}`);
      return;
    }
    setDirection("forward");
    setStep((s) => s + 1);
    requestAnimationFrame(() => heading.current?.focus());
  }
  function addFiles(files: FileList | null) {
    if (!files) return;
    const selected = Array.from(files);
    const error = validateAttachments(selected, images.length);
    if (error) {
      setFileError(error);
      return;
    }
    setFileError("");
    setImages((prev) => [
      ...prev,
      ...selected.map((f) => ({ name: f.name, url: URL.createObjectURL(f) })),
    ]);
  }
  const fieldError = (key: string) =>
    errors[key] ? <span className="field-error">{errors[key]}</span> : null;
  const field = (
    key: "name" | "phone" | "email" | "address" | "date",
    label: string,
    type = "text",
    autoComplete = "off",
  ) => (
    <label className="field">
      {label}
      <input
        type={type}
        autoComplete={autoComplete}
        value={data[key]}
        maxLength={key === "address" ? 300 : key === "email" ? 255 : key === "phone" ? 13 : 100}
        onChange={(e) => update(key, e.target.value)}
        aria-invalid={!!errors[key]}
      />
      {fieldError(key)}
    </label>
  );
  if (reference)
    return (
      <div className="form-panel success-panel" role="status">
        <span className="success-sparkle" aria-hidden="true" />
        <CheckCircle2 size={48} />
        <h2>Demo request prepared.</h2>
        <span className="demo-ref">{reference}</span>
        <p>
          This temporary demonstration reference is not a real booking number.
          <br />
          Your request has not been sent, and no appointment is reserved.
        </p>
        <p>
          To make a real request, call{" "}
          <a className="text-link" href="tel:+14164538380">
            +1 (416) 453-8380
          </a>
          .
        </p>
        <button
          className="button outline"
          onClick={() => {
            setReference("");
            setStep(0);
            setData({
              service: "",
              property: "",
              description: "",
              district: "",
              address: "",
              date: "",
              time: "",
              name: "",
              phone: "",
              email: "",
              consent: false,
            });
            images.forEach((i) => URL.revokeObjectURL(i.url));
            setImages([]);
          }}
        >
          Start a new demo request
        </button>
      </div>
    );
  return (
    <>
      <div className="draft-notice">
        Demonstration only. Information and image previews stay in this page temporarily. Nothing is
        uploaded, saved or delivered to EcoNex.
      </div>
      <div className="wizard-layout">
        <aside className="wizard-sidebar">
          <div className="wizard-progress" aria-hidden="true">
            <span style={{ transform: `scaleY(${step / 6})` }} />
          </div>
          <ol>
            {labels.map((label, i) => (
              <li
                key={label}
                className={step === i ? "current" : ""}
                aria-current={step === i ? "step" : undefined}
              >
                <span>{step > i ? <Check size={13} /> : i + 1}</span>
                {label}
              </li>
            ))}
          </ol>
          <p>
            Need to speak to us directly?
            <br />
            <a href="tel:+14164538380" className="text-link">
              +1 (416) 453-8380
            </a>
          </p>
        </aside>
        <div key={step} className={`wizard-main wizard-step-${direction}`}>
          <div className="wizard-step-dots" aria-hidden="true">
            {labels.map((label, index) => (
              <span key={label} data-active={index <= step} />
            ))}
          </div>
          <span className="eyebrow">STEP {step + 1} OF 7</span>
          <h2 ref={heading} tabIndex={-1}>
            {labels[step]}
          </h2>
          <p>
            {
              [
                "Select the service that best matches your requirement.",
                "Tell us what kind of space needs support.",
                "A little detail helps put your requirement into context.",
                "Share your property’s district and address.",
                "Choose a preference only — this is not an availability calendar.",
                "Provide contact details for this unsent demonstration.",
                "Check your information before preparing the demonstration request.",
              ][step]
            }
          </p>
          {step === 0 && (
            <div className="choice-grid">
              {services.map((s) => (
                <button
                  key={s.slug}
                  className={`choice ${data.service === s.slug ? "selected" : ""}`}
                  aria-pressed={data.service === s.slug}
                  onClick={() => update("service", s.slug)}
                >
                  <s.icon size={24} />
                  {s.title}
                  {data.service === s.slug && <Check size={15} />}
                </button>
              ))}
            </div>
          )}
          {step === 1 && (
            <div className="choice-grid">
              {[Home, Building2, Boxes].map((Icon, i) => {
                const label = ["Residential", "Commercial", "Other"][i]!;
                return (
                  <button
                    key={label}
                    className={`choice ${data.property === label ? "selected" : ""}`}
                    aria-pressed={data.property === label}
                    onClick={() => update("property", label)}
                  >
                    <Icon size={25} />
                    {label}
                  </button>
                );
              })}
            </div>
          )}
          {step === 2 && (
            <>
              <label className="field">
                Describe the issue
                <textarea
                  maxLength={2000}
                  value={data.description}
                  onChange={(e) => update("description", e.target.value)}
                  placeholder="What is happening, and where?"
                  aria-invalid={!!errors["description"]}
                />
                {fieldError("description")}
              </label>
              <label className="field">
                <span>
                  <Upload size={15} /> Add image previews (optional)
                </span>
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  multiple
                  onChange={(e) => {
                    addFiles(e.target.files);
                    e.target.value = "";
                  }}
                />
                <span>Up to 4 JPG, PNG or WebP images. Maximum 5 MB each. Preview only.</span>
              </label>
              {fileError && (
                <p className="error-banner" role="alert">
                  {fileError}
                </p>
              )}
              <div className="attachments">
                {images.map((i) => (
                  <div className="attachment" key={i.url}>
                    <img src={i.url} alt={i.name} />
                    <span>{i.name}</span>
                    <button
                      aria-label={`Remove ${i.name}`}
                      onClick={() => {
                        URL.revokeObjectURL(i.url);
                        setImages((prev) => prev.filter((x) => x.url !== i.url));
                      }}
                    >
                      Remove image
                    </button>
                  </div>
                ))}
              </div>
            </>
          )}
          {step === 3 && (
            <>
              <label className="field">
                District
                <select
                  value={data.district}
                  onChange={(e) => update("district", e.target.value)}
                  aria-invalid={!!errors["district"]}
                >
                  <option value="">Select a district</option>
                  {districts.map((d) => (
                    <option key={d}>{d}</option>
                  ))}
                </select>
                {fieldError("district")}
              </label>
              {field("address", "Property address", "text", "street-address")}
              <p>Selecting a district does not confirm service availability there.</p>
            </>
          )}
          {step === 4 && (
            <>
              {field("date", "Preferred date", "date")}
              <div className="choice-grid">
                {["Morning", "Afternoon", "Flexible"].map((t) => (
                  <button
                    key={t}
                    className={`choice ${data.time === t ? "selected" : ""}`}
                    aria-pressed={data.time === t}
                    onClick={() => update("time", t)}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </>
          )}
          {step === 5 && (
            <>
              {field("name", "Full name", "text", "name")}
              <div className="form-grid">
                {field("phone", "Phone number", "tel", "tel")}
                {field("email", "Email address", "email", "email")}
              </div>
            </>
          )}
          {step === 6 && (
            <>
              <div className="review-table">
                {[
                  ["Service", services.find((s) => s.slug === data.service)?.title ?? data.service],
                  ["Property", data.property],
                  ["Issue", data.description],
                  ["District", data.district],
                  ["Address", data.address],
                  ["Preferred date", `${data.date} · ${data.time}`],
                  ["Name", data.name],
                  ["Phone", data.phone],
                  ["Email", data.email],
                  ["Image previews", String(images.length)],
                ].map(([k, v]) => (
                  <div key={k}>
                    <span>{k}</span>
                    <strong>{v}</strong>
                  </div>
                ))}
              </div>
              <label className="form-checkbox">
                <input
                  type="checkbox"
                  checked={data.consent}
                  onChange={(e) => update("consent", e.target.checked)}
                />
                <span>
                  I understand this is a demonstration. My request will not be sent, no appointment
                  is reserved, and this reference will not be trackable.
                </span>
              </label>
            </>
          )}
          {Object.keys(errors).length > 0 && (
            <div className="error-banner" role="alert">
              {Object.entries(errors).map(([key, value]) => (
                <div key={key}>{value}</div>
              ))}
            </div>
          )}
          <div className="wizard-bottom">
            <button
              className="button outline"
              disabled={step === 0}
              onClick={() => {
                setDirection("back");
                setStep((s) => s - 1);
                setErrors({});
                requestAnimationFrame(() => heading.current?.focus());
              }}
            >
              <ArrowLeft size={17} /> Back
            </button>
            <button className="button" onClick={next}>
              {step === 6 ? "Prepare demo request" : "Continue"}
              <ArrowRight size={17} />
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
