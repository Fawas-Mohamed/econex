import { useEffect, useRef, useState } from "react";
import { ArrowRight, ArrowLeft, Check, Upload } from "lucide-react";
import { services, serviceCategories } from "../data/content";
import { clientConfig, propertyClassifications } from "../data/client-config";
import { bookingSteps, bookingSchema, validateAttachments } from "../lib/form-validation";
import { PrototypeConfirmation } from "./prototype-confirmation";
type BookingData = {
  categorySlug: string;
  service: string;
  property: string;
  description: string;
  address: string;
  date: string;
  time: string;
  name: string;
  phone: string;
  email: string;
  consent: boolean;
};
const labels = [
  "Choose service category",
  "Property classification",
  "Describe the issue",
  "Location",
  "Preferred date",
  "Your details",
  "Review request",
];
type Preview = { name: string; url: string };
export function BookingWizard({ initialService }: { initialService: string }) {
  const initial = services.find((service) => service.slug === initialService);
  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState<"forward" | "back">("forward");
  const [data, setData] = useState<BookingData>({
    categorySlug: initial?.categorySlug ?? "",
    service: initial?.slug ?? "",
    property: "",
    description: "",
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
  const [complete, setComplete] = useState(false);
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
      setComplete(true);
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
        maxLength={key === "address" ? 300 : key === "email" ? 255 : key === "phone" ? 30 : 100}
        onChange={(e) => update(key, e.target.value)}
        aria-invalid={!!errors[key]}
      />
      {fieldError(key)}
    </label>
  );
  if (complete)
    return (
      <PrototypeConfirmation
        onRestart={() => {
          setComplete(false);
          setStep(0);
          setData({
            categorySlug: "",
            service: "",
            property: "",
            description: "",
            address: "",
            date: "",
            time: "",
            name: "",
            phone: "",
            email: "",
            consent: false,
          });
          images.forEach((image) => URL.revokeObjectURL(image.url));
          setImages([]);
        }}
        restartLabel="Start a new demonstration"
      />
    );
  return (
    <>
      <div className="draft-notice">
        Demonstration only. Information and image previews stay in this page temporarily. Nothing is
        uploaded, saved or delivered to EverBreeze Comfort.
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
            Need the existing general contact number?{" "}
            <a href={`tel:${clientConfig.contactPhone.e164}`} className="text-link">
              {clientConfig.contactPhone.display}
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
                "Choose the service category and an available service if one is listed.",
                "Tell us whether the property is high-rise residential or commercial units.",
                "A little detail helps put your requirement into context.",
                "Share the property address. Service coverage is not confirmed by this form.",
                "Choose a preference only — this is not an availability calendar.",
                "Provide contact details for this unsent demonstration.",
                "Check your information before preparing the demonstration request.",
              ][step]
            }
          </p>
          {step === 0 && (
            <>
              <label className="field">
                Service category
                <select
                  value={data.categorySlug}
                  onChange={(event) => {
                    update("categorySlug", event.target.value);
                    update("service", "");
                  }}
                  aria-invalid={!!errors["categorySlug"]}
                  required
                >
                  <option value="">Select a service category</option>
                  {serviceCategories.map((category) => (
                    <option key={category.slug} value={category.slug}>
                      {category.title}
                    </option>
                  ))}
                </select>
                {fieldError("categorySlug")}
              </label>
              {data.categorySlug === "preventive-maintenance" ? (
                <div className="draft-notice">
                  No additional services are confirmed in this category yet. Describe the
                  requirement in the next step.
                </div>
              ) : data.categorySlug ? (
                <label className="field">
                  Service
                  <select
                    value={data.service}
                    onChange={(event) => update("service", event.target.value)}
                    aria-invalid={!!errors["service"]}
                    required
                  >
                    <option value="">Select a service</option>
                    {services
                      .filter((service) => service.categorySlug === data.categorySlug)
                      .map((service) => (
                        <option key={service.slug} value={service.slug}>
                          {service.title}
                        </option>
                      ))}
                  </select>
                  {fieldError("service")}
                </label>
              ) : null}
            </>
          )}
          {step === 1 && (
            <div className="choice-grid">
              {propertyClassifications.map((label) => {
                return (
                  <button
                    key={label}
                    className={`choice ${data.property === label ? "selected" : ""}`}
                    aria-pressed={data.property === label}
                    onClick={() => update("property", label)}
                  >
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
              {field("address", "Property address", "text", "street-address")}
              <p>The address is used only to prepare this local demonstration summary.</p>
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
                  [
                    "Category",
                    serviceCategories.find((category) => category.slug === data.categorySlug)
                      ?.title ?? "",
                  ],
                  [
                    "Service",
                    services.find((s) => s.slug === data.service)?.title ??
                      "Describe the Preventive Maintenance requirement",
                  ],
                  ["Property", data.property],
                  ["Issue", data.description],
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
                  required
                  aria-invalid={!!errors["consent"]}
                  aria-describedby={errors["consent"] ? "booking-error-consent" : undefined}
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
                <div key={key} id={`booking-error-${key}`}>{value}</div>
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
