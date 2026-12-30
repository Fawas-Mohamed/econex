import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { clientConfig, propertyClassifications } from "../data/client-config";
import { fanCoilQuoteDetailsSchema, fanCoilQuoteSchema } from "../lib/form-validation";
import { services } from "../data/content";
import { PrototypeConfirmation } from "./prototype-confirmation";

type FanCoilQuoteData = {
  property: string;
  buildingAddress: string;
  contactName: string;
  contactEmail: string;
  contactNumber: string;
  floors: string;
  equipment: string;
  otherEquipment: string;
  suites: string;
  units: string;
  consent: boolean;
};

const emptyData: FanCoilQuoteData = {
  property: "",
  buildingAddress: "",
  contactName: "",
  contactEmail: "",
  contactNumber: "",
  floors: "",
  equipment: "",
  otherEquipment: "",
  suites: "",
  units: "",
  consent: false,
};

const fieldLabels: Record<keyof Omit<FanCoilQuoteData, "consent">, string> = {
  property: "Property classification",
  buildingAddress: "Building address",
  contactName: "Contact name",
  contactEmail: "Contact email",
  contactNumber: "Contact number",
  floors: "Number of floors",
  equipment: "Type of in-suite HVAC equipment",
  otherEquipment: "Equipment type explanation",
  suites: "Total number of suites",
  units: "Total number of in-suite HVAC units",
};

const fanCoil = services.find((service) => service.slug === "fan-coil-preventive-maintenance")!;

export function FanCoilQuoteForm() {
  const [data, setData] = useState(emptyData);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [review, setReview] = useState(false);
  const [complete, setComplete] = useState(false);
  const headingRef = useRef<HTMLHeadingElement>(null);

  function update<K extends keyof FanCoilQuoteData>(key: K, value: FanCoilQuoteData[K]) {
    setData((previous) => ({ ...previous, [key]: value }));
    setErrors((previous) => {
      const next = { ...previous };
      delete next[key];
      return next;
    });
  }

  function validate(final = false) {
    const result = (final ? fanCoilQuoteSchema : fanCoilQuoteDetailsSchema).safeParse(data);
    if (!result.success) {
      const next: Record<string, string> = {};
      for (const issue of result.error.issues) next[String(issue.path[0])] = issue.message;
      setErrors(next);
      return false;
    }
    setErrors({});
    return true;
  }

  function beginReview() {
    if (!validate()) return;
    setReview(true);
    requestAnimationFrame(() => headingRef.current?.focus());
  }

  function finish() {
    if (!validate(true)) return;
    setComplete(true);
  }

  function restart() {
    setData(emptyData);
    setErrors({});
    setReview(false);
    setComplete(false);
    requestAnimationFrame(() => headingRef.current?.focus());
  }

  const error = (key: keyof FanCoilQuoteData) =>
    errors[key] ? (
      <span className="field-error" id={`fan-coil-error-${key}`}>
        {errors[key]}
      </span>
    ) : null;
  const describedBy = (key: keyof FanCoilQuoteData) =>
    errors[key] ? `fan-coil-error-${key}` : undefined;

  if (complete)
    return <PrototypeConfirmation onRestart={restart} restartLabel="Start a new demonstration" />;

  return (
    <form
      className="form-panel fan-coil-quote"
      aria-labelledby="fan-coil-quote-heading"
      onSubmit={(event) => event.preventDefault()}
    >
      <span className="eyebrow">
        {fanCoil.category} / {fanCoil.title}
      </span>
      <input type="hidden" name="categorySlug" value={fanCoil.categorySlug} />
      <input type="hidden" name="service" value={fanCoil.slug} />
      <h2 id="fan-coil-quote-heading" ref={headingRef} tabIndex={-1}>
        {review ? "Review the building details" : "Building and contact details"}
      </h2>
      <p className="section-intro">
        All eight building and contact details are required. This prototype does not send or save
        the information.
      </p>

      {!review ? (
        <div className="fan-coil-quote-fields">
          <label className="field">
            <span>
              Property classification<span aria-hidden="true">&nbsp;*</span>
            </span>
            <select
              value={data.property}
              onChange={(event) => update("property", event.target.value)}
              aria-invalid={!!errors["property"]}
              aria-describedby={describedBy("property")}
              required
            >
              <option value="">Select a property classification</option>
              {propertyClassifications.map((property) => (
                <option key={property}>{property}</option>
              ))}
            </select>
            {error("property")}
          </label>
          <label className="field">
            <span>
              Building address<span aria-hidden="true">&nbsp;*</span>
            </span>
            <input
              autoComplete="street-address"
              maxLength={300}
              value={data.buildingAddress}
              onChange={(event) => update("buildingAddress", event.target.value)}
              aria-invalid={!!errors["buildingAddress"]}
              aria-describedby={describedBy("buildingAddress")}
              required
            />
            {error("buildingAddress")}
          </label>
          <div className="form-grid">
            <label className="field">
              <span>
                Contact name<span aria-hidden="true">&nbsp;*</span>
              </span>
              <input
                autoComplete="name"
                maxLength={100}
                value={data.contactName}
                onChange={(event) => update("contactName", event.target.value)}
                aria-invalid={!!errors["contactName"]}
                aria-describedby={describedBy("contactName")}
                required
              />
              {error("contactName")}
            </label>
            <label className="field">
              <span>
                Contact email<span aria-hidden="true">&nbsp;*</span>
              </span>
              <input
                type="email"
                autoComplete="email"
                maxLength={255}
                value={data.contactEmail}
                onChange={(event) => update("contactEmail", event.target.value)}
                aria-invalid={!!errors["contactEmail"]}
                aria-describedby={describedBy("contactEmail")}
                required
              />
              {error("contactEmail")}
            </label>
          </div>
          <div className="form-grid">
            <label className="field">
              <span>
                Contact number<span aria-hidden="true">&nbsp;*</span>
              </span>
              <input
                type="tel"
                autoComplete="tel"
                inputMode="tel"
                maxLength={30}
                placeholder="Include country code if needed"
                value={data.contactNumber}
                onChange={(event) => update("contactNumber", event.target.value)}
                aria-invalid={!!errors["contactNumber"]}
                aria-describedby={describedBy("contactNumber")}
                required
              />
              {error("contactNumber")}
            </label>
            <label className="field">
              <span>
                Number of floors<span aria-hidden="true">&nbsp;*</span>
              </span>
              <input
                inputMode="numeric"
                maxLength={3}
                value={data.floors}
                onChange={(event) => update("floors", event.target.value)}
                aria-invalid={!!errors["floors"]}
                aria-describedby={`fan-coil-floor-help${describedBy("floors") ? ` ${describedBy("floors")}` : ""}`}
                required
              />
              <small id="fan-coil-floor-help">
                Technical input range: 1 to {clientConfig.maxBuildingFloors}. This is not a company
                service policy.
              </small>
              {error("floors")}
            </label>
          </div>
          <label className="field">
            <span>
              Type of in-suite HVAC equipment<span aria-hidden="true">&nbsp;*</span>
            </span>
            <select
              value={data.equipment}
              onChange={(event) => update("equipment", event.target.value)}
              aria-invalid={!!errors["equipment"]}
              aria-describedby={describedBy("equipment")}
              required
            >
              <option value="">Select if known</option>
              {clientConfig.fanCoilEquipmentOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            <small>
              Equipment choices are provisional and await EverBreeze Comfort confirmation.
            </small>
            {error("equipment")}
          </label>
          {data.equipment === "other" && (
            <label className="field">
              <span>
                Please explain the equipment type<span aria-hidden="true">&nbsp;*</span>
              </span>
              <input
                maxLength={100}
                value={data.otherEquipment}
                onChange={(event) => update("otherEquipment", event.target.value)}
                aria-invalid={!!errors["otherEquipment"]}
                aria-describedby={describedBy("otherEquipment")}
                required
              />
              {error("otherEquipment")}
            </label>
          )}
          <div className="form-grid">
            <label className="field">
              <span>
                Total number of suites<span aria-hidden="true">&nbsp;*</span>
              </span>
              <input
                inputMode="numeric"
                value={data.suites}
                onChange={(event) => update("suites", event.target.value)}
                aria-invalid={!!errors["suites"]}
                aria-describedby={describedBy("suites")}
                required
              />
              {error("suites")}
            </label>
            <label className="field">
              <span>
                Total number of in-suite HVAC units<span aria-hidden="true">&nbsp;*</span>
              </span>
              <input
                inputMode="numeric"
                value={data.units}
                onChange={(event) => update("units", event.target.value)}
                aria-invalid={!!errors["units"]}
                aria-describedby={describedBy("units")}
                required
              />
              {error("units")}
            </label>
          </div>
          <p className="field-hint">
            The number of HVAC units may be greater than the number of suites.
          </p>
          <button type="button" className="button" onClick={beginReview}>
            Review details <ArrowRight size={17} />
          </button>
        </div>
      ) : (
        <>
          <dl className="scope-review fan-coil-review">
            {(Object.keys(fieldLabels) as Array<keyof typeof fieldLabels>).map((key) => (
              <div key={key}>
                <dt>{fieldLabels[key]}</dt>
                <dd>
                  {key === "equipment" && data.equipment === "other"
                    ? data.otherEquipment
                    : (clientConfig.fanCoilEquipmentOptions.find((item) => item.value === data[key])
                        ?.label ?? data[key])}
                </dd>
              </div>
            ))}
          </dl>
          <label className="form-checkbox">
            <input
              type="checkbox"
              checked={data.consent}
              onChange={(event) => update("consent", event.target.checked)}
              aria-invalid={!!errors["consent"]}
              aria-describedby={describedBy("consent")}
            />
            <span>
              I understand this is a demonstration. The information will not be sent or saved.
            </span>
          </label>
          {error("consent")}
          <div className="scope-actions">
            <button
              type="button"
              className="button outline"
              onClick={() => {
                setReview(false);
                setErrors({});
                requestAnimationFrame(() => headingRef.current?.focus());
              }}
            >
              <ArrowLeft size={17} /> Edit details
            </button>
            <button type="button" className="button" onClick={finish}>
              Complete demonstration <ArrowRight size={17} />
            </button>
          </div>
        </>
      )}
    </form>
  );
}
