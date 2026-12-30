import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { serviceCategories, services } from "../data/content";
import { propertyClassifications, type PropertyClassification } from "../data/client-config";
import { scopeEstimatorSchema, scopeEstimatorSteps } from "../lib/form-validation";
import { PrototypeConfirmation } from "./prototype-confirmation";

type ScopeData = {
  property: PropertyClassification | "";
  categorySlug: string;
  service: string;
  address: string;
  requirement: string;
  equipment: string;
  suiteCount: string;
  unitCount: string;
  notes: string;
  name: string;
  email: string;
  phone: string;
  consent: boolean;
};

const blankScope: ScopeData = {
  property: "",
  categorySlug: "",
  service: "",
  address: "",
  requirement: "",
  equipment: "",
  suiteCount: "",
  unitCount: "",
  notes: "",
  name: "",
  email: "",
  phone: "",
  consent: false,
};

const stepTitles = ["Property type", "Service", "Project details", "Contact details", "Review"];

export function ScopeEstimator() {
  const [step, setStep] = useState(0);
  const [data, setData] = useState<ScopeData>(blankScope);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [complete, setComplete] = useState(false);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const selectedCategory = serviceCategories.find((item) => item.slug === data.categorySlug);
  const availableServices = services.filter((item) => item.categorySlug === data.categorySlug);
  const hasBuildingCounts =
    data.categorySlug === "preventive-maintenance" ||
    ["fan-coil-retrofit", "heat-pump-replacement", "hallway-grille-cleaning"].includes(
      data.service,
    );

  function update<K extends keyof ScopeData>(key: K, value: ScopeData[K]) {
    setData((previous) => ({ ...previous, [key]: value }));
    setErrors((previous) => {
      const next = { ...previous };
      delete next[key];
      return next;
    });
  }

  function goTo(nextStep: number) {
    setStep(nextStep);
    requestAnimationFrame(() => headingRef.current?.focus());
  }

  function continueStep() {
    const result = scopeEstimatorSteps[step]?.safeParse(data);
    if (!result?.success) {
      const next: Record<string, string> = {};
      for (const issue of result?.error.issues ?? []) next[String(issue.path[0])] = issue.message;
      setErrors(next);
      return;
    }
    setErrors({});
    if (step === stepTitles.length - 1) {
      const finalResult = scopeEstimatorSchema.safeParse(data);
      if (!finalResult.success) {
        const next: Record<string, string> = {};
        for (const issue of finalResult.error.issues) next[String(issue.path[0])] = issue.message;
        setErrors(next);
        return;
      }
      setComplete(true);
      return;
    }
    goTo(step + 1);
  }

  function restart() {
    setData(blankScope);
    setErrors({});
    setStep(0);
    setComplete(false);
    requestAnimationFrame(() => headingRef.current?.focus());
  }

  const fieldError = (key: keyof ScopeData) =>
    errors[key] ? (
      <span className="field-error" id={`scope-error-${key}`}>
        {errors[key]}
      </span>
    ) : null;
  const describedBy = (key: keyof ScopeData) => (errors[key] ? `scope-error-${key}` : undefined);

  if (complete)
    return <PrototypeConfirmation onRestart={restart} restartLabel="Restart estimator" />;

  return (
    <form
      className="scope-estimator-panel"
      aria-labelledby="scope-step-heading"
      onSubmit={(event) => event.preventDefault()}
    >
      <div className="scope-progress-wrap">
        <progress
          value={step + 1}
          max={stepTitles.length}
          aria-label={`Step ${step + 1} of ${stepTitles.length}`}
        />
        <ol className="scope-progress-list" aria-label="Estimator steps">
          {stepTitles.map((title, index) => (
            <li
              key={title}
              aria-current={step === index ? "step" : undefined}
              data-complete={step > index}
            >
              <span>{step > index ? <Check size={13} aria-hidden="true" /> : index + 1}</span>
              {title}
            </li>
          ))}
        </ol>
      </div>
      <div className="scope-step-content">
        <span className="eyebrow">
          STEP {step + 1} OF {stepTitles.length}
        </span>
        <h2 id="scope-step-heading" ref={headingRef} tabIndex={-1}>
          {stepTitles[step]}
        </h2>
        <p className="section-intro">
          {
            [
              "Choose the property classification that best fits the building.",
              "Choose a service category, then select a service where one is listed.",
              "Share the property and equipment details relevant to your requirement.",
              "Add contact information for this unsent demonstration.",
              "Review your information before completing the local demonstration.",
            ][step]
          }
        </p>

        {step === 0 && (
          <fieldset className="scope-choice-fieldset">
            <legend>
              Property classification <span aria-hidden="true">*</span>
            </legend>
            <div className="scope-choice-grid">
              {propertyClassifications.map((property) => (
                <label
                  className={`scope-option ${data.property === property ? "selected" : ""}`}
                  key={property}
                >
                  <input
                    type="radio"
                    name="property"
                    value={property}
                    checked={data.property === property}
                    onChange={() => update("property", property)}
                    aria-describedby={describedBy("property")}
                  />
                  <span>{property}</span>
                </label>
              ))}
            </div>
            {fieldError("property")}
          </fieldset>
        )}

        {step === 1 && (
          <div className="scope-service-choices">
            <fieldset className="scope-choice-fieldset">
              <legend>
                Service category <span aria-hidden="true">*</span>
              </legend>
              <div className="scope-choice-grid">
                {serviceCategories.map((category) => (
                  <label
                    className={`scope-option ${data.categorySlug === category.slug ? "selected" : ""}`}
                    key={category.slug}
                  >
                    <input
                      type="radio"
                      name="category"
                      value={category.slug}
                      checked={data.categorySlug === category.slug}
                      onChange={() => {
                        update("categorySlug", category.slug);
                        update("service", "");
                      }}
                      aria-describedby={describedBy("categorySlug")}
                    />
                    <span>
                      <strong>{category.title}</strong>
                      <small>{category.short}</small>
                    </span>
                  </label>
                ))}
              </div>
              {fieldError("categorySlug")}
            </fieldset>
            {selectedCategory?.slug === "preventive-maintenance" ? (
              <div className="draft-notice" role="note">
                No additional services are confirmed in this category yet. Continue and describe the
                program or property requirement in the next step.
              </div>
            ) : selectedCategory ? (
              <fieldset className="scope-choice-fieldset">
                <legend>
                  Service <span aria-hidden="true">*</span>
                </legend>
                <div className="scope-service-list">
                  {availableServices.map((service) => (
                    <label
                      className={`scope-option ${data.service === service.slug ? "selected" : ""}`}
                      key={service.slug}
                    >
                      <input
                        type="radio"
                        name="service"
                        value={service.slug}
                        checked={data.service === service.slug}
                        onChange={() => update("service", service.slug)}
                        aria-describedby={describedBy("service")}
                      />
                      <span>
                        <strong>{service.title}</strong>
                        <small>{service.short}</small>
                      </span>
                    </label>
                  ))}
                </div>
                {fieldError("service")}
              </fieldset>
            ) : null}
          </div>
        )}

        {step === 2 && (
          <div className="scope-fields">
            <label className="field">
              <span>
                Building address<span aria-hidden="true">&nbsp;*</span>
              </span>
              <input
                autoComplete="street-address"
                maxLength={300}
                value={data.address}
                onChange={(event) => update("address", event.target.value)}
                aria-invalid={!!errors["address"]}
                aria-describedby={describedBy("address")}
                required
              />
              {fieldError("address")}
            </label>
            <label className="field">
              <span>
                Describe your requirement<span aria-hidden="true">&nbsp;*</span>
              </span>
              <textarea
                rows={4}
                maxLength={2000}
                value={data.requirement}
                onChange={(event) => update("requirement", event.target.value)}
                aria-invalid={!!errors["requirement"]}
                aria-describedby={describedBy("requirement")}
                required
              />
              {fieldError("requirement")}
            </label>
            <label className="field">
              Relevant HVAC equipment (if known)
              <input
                maxLength={100}
                value={data.equipment}
                onChange={(event) => update("equipment", event.target.value)}
                aria-invalid={!!errors["equipment"]}
                aria-describedby={describedBy("equipment")}
              />
              {fieldError("equipment")}
            </label>
            {hasBuildingCounts && (
              <div className="form-grid">
                <label className="field">
                  Approximate number of suites (optional)
                  <input
                    inputMode="numeric"
                    value={data.suiteCount}
                    onChange={(event) => update("suiteCount", event.target.value)}
                    aria-invalid={!!errors["suiteCount"]}
                    aria-describedby={describedBy("suiteCount")}
                  />
                  {fieldError("suiteCount")}
                </label>
                <label className="field">
                  Approximate number of HVAC units (optional)
                  <input
                    inputMode="numeric"
                    value={data.unitCount}
                    onChange={(event) => update("unitCount", event.target.value)}
                    aria-invalid={!!errors["unitCount"]}
                    aria-describedby={describedBy("unitCount")}
                  />
                  {fieldError("unitCount")}
                </label>
              </div>
            )}
            <label className="field">
              Additional notes (optional)
              <textarea
                rows={3}
                maxLength={1000}
                value={data.notes}
                onChange={(event) => update("notes", event.target.value)}
                aria-invalid={!!errors["notes"]}
                aria-describedby={describedBy("notes")}
              />
              {fieldError("notes")}
            </label>
          </div>
        )}

        {step === 3 && (
          <div className="scope-fields">
            <label className="field">
              <span>
                Contact name<span aria-hidden="true">&nbsp;*</span>
              </span>
              <input
                autoComplete="name"
                maxLength={100}
                value={data.name}
                onChange={(event) => update("name", event.target.value)}
                aria-invalid={!!errors["name"]}
                aria-describedby={describedBy("name")}
                required
              />
              {fieldError("name")}
            </label>
            <label className="field">
              <span>
                Contact email<span aria-hidden="true">&nbsp;*</span>
              </span>
              <input
                type="email"
                autoComplete="email"
                maxLength={255}
                value={data.email}
                onChange={(event) => update("email", event.target.value)}
                aria-invalid={!!errors["email"]}
                aria-describedby={describedBy("email")}
                required
              />
              {fieldError("email")}
            </label>
            <label className="field">
              <span>
                Phone number<span aria-hidden="true">&nbsp;*</span>
              </span>
              <input
                type="tel"
                autoComplete="tel"
                inputMode="tel"
                maxLength={30}
                placeholder="Include country code if needed"
                value={data.phone}
                onChange={(event) => update("phone", event.target.value)}
                aria-invalid={!!errors["phone"]}
                aria-describedby={describedBy("phone")}
                required
              />
              {fieldError("phone")}
            </label>
          </div>
        )}

        {step === 4 && (
          <>
            <dl className="scope-review">
              <div>
                <dt>Property</dt>
                <dd>{data.property}</dd>
              </div>
              <div>
                <dt>Category</dt>
                <dd>{selectedCategory?.title}</dd>
              </div>
              <div>
                <dt>Service</dt>
                <dd>
                  {services.find((item) => item.slug === data.service)?.title ??
                    "Describe Preventive Maintenance requirement"}
                </dd>
              </div>
              <div>
                <dt>Building address</dt>
                <dd>{data.address}</dd>
              </div>
              <div>
                <dt>Requirement</dt>
                <dd>{data.requirement}</dd>
              </div>
              {data.equipment && (
                <div>
                  <dt>Equipment</dt>
                  <dd>{data.equipment}</dd>
                </div>
              )}
              {data.suiteCount && (
                <div>
                  <dt>Suites</dt>
                  <dd>{data.suiteCount}</dd>
                </div>
              )}
              {data.unitCount && (
                <div>
                  <dt>HVAC units</dt>
                  <dd>{data.unitCount}</dd>
                </div>
              )}
              {data.notes && (
                <div>
                  <dt>Notes</dt>
                  <dd>{data.notes}</dd>
                </div>
              )}
              <div>
                <dt>Contact</dt>
                <dd>
                  {data.name} · {data.email} · {data.phone}
                </dd>
              </div>
            </dl>
            <label className="form-checkbox scope-consent">
              <input
                type="checkbox"
                checked={data.consent}
                onChange={(event) => update("consent", event.target.checked)}
                aria-invalid={!!errors["consent"]}
                aria-describedby={describedBy("consent")}
              />
              <span>
                I understand this is a demonstration and my information will not be sent or saved.
              </span>
            </label>
            {fieldError("consent")}
          </>
        )}

        <div className="scope-actions">
          <button
            type="button"
            className="button outline"
            disabled={step === 0}
            onClick={() => goTo(step - 1)}
          >
            <ArrowLeft size={17} /> Back
          </button>
          <button type="button" className="button" onClick={continueStep}>
            {step === stepTitles.length - 1 ? "Complete demonstration" : "Continue"}
            <ArrowRight size={17} />
          </button>
        </div>
      </div>
    </form>
  );
}
