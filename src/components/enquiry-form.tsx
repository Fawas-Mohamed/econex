import { useState, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { contactSchema, quoteSchema } from "../lib/form-validation";
import { serviceCategories, services } from "../data/content";
import { propertyClassifications } from "../data/client-config";
import { PrototypeConfirmation } from "./prototype-confirmation";

export function EnquiryForm({
  quote = false,
  initialCategory = "",
  initialService = "",
}: {
  quote?: boolean;
  initialCategory?: string;
  initialService?: string;
}) {
  const [done, setDone] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [messageLength, setMessageLength] = useState(0);
  const [category, setCategory] = useState(initialCategory);
  const [service, setService] = useState(initialService);
  const options = services.filter((item) => item.categorySlug === category);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget));
    const result = (quote ? quoteSchema : contactSchema).safeParse({
      ...data,
      consent: data["consent"] === "on",
    });
    if (!result.success) {
      const next: Record<string, string> = {};
      for (const issue of result.error.issues) next[String(issue.path[0])] = issue.message;
      setErrors(next);
      return;
    }
    setErrors({});
    setDone(true);
  }

  const error = (key: string) =>
    errors[key] ? (
      <span className="field-error" id={`error-${key}`}>
        {errors[key]}
      </span>
    ) : null;

  if (done) {
    return (
      <PrototypeConfirmation
        onRestart={() => {
          setDone(false);
          setCategory(initialCategory);
          setService(initialService);
          setErrors({});
          setMessageLength(0);
        }}
        restartLabel="Prepare another demonstration"
      />
    );
  }

  return (
    <form className="form-panel" onSubmit={submit} noValidate>
      <h2>{quote ? "Tell us about your project." : "Let’s start a conversation."}</h2>
      <div className="draft-notice">
        Demonstration only. This form validates your information in this page but does not send or
        save it.
      </div>
      <div className="form-grid">
        <label className="field">
          <span>
            Contact name<span aria-hidden="true">&nbsp;*</span>
          </span>
          <input
            name="name"
            autoComplete="name"
            maxLength={100}
            aria-invalid={!!errors["name"]}
            aria-describedby={errors["name"] ? "error-name" : undefined}
            required
          />
          {error("name")}
        </label>
        <label className="field">
          <span>
            Phone number<span aria-hidden="true">&nbsp;*</span>
          </span>
          <input
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="Include country code if needed"
            maxLength={30}
            aria-invalid={!!errors["phone"]}
            aria-describedby={errors["phone"] ? "error-phone" : undefined}
            required
          />
          {error("phone")}
        </label>
      </div>
      <label className="field">
        <span>
          Email address<span aria-hidden="true">&nbsp;*</span>
        </span>
        <input
          type="email"
          name="email"
          autoComplete="email"
          maxLength={255}
          aria-invalid={!!errors["email"]}
          aria-describedby={errors["email"] ? "error-email" : undefined}
          required
        />
        {error("email")}
      </label>
      {quote && (
        <fieldset className="form-fieldset project-context">
          <legend>Project context</legend>
          <label className="field">
            Company name (optional)
            <input name="company" maxLength={100} />
            {error("company")}
          </label>
          <div className="form-grid">
            <label className="field">
              <span>
                Property classification<span aria-hidden="true">&nbsp;*</span>
              </span>
              <select
                name="property"
                defaultValue=""
                required
                aria-invalid={!!errors["property"]}
                aria-describedby={errors["property"] ? "error-property" : undefined}
              >
                <option value="">Select a property classification</option>
                {propertyClassifications.map((value) => (
                  <option key={value}>{value}</option>
                ))}
              </select>
              {error("property")}
            </label>
            <label className="field">
              <span>
                Building address<span aria-hidden="true">&nbsp;*</span>
              </span>
              <input
                name="address"
                autoComplete="street-address"
                maxLength={300}
                required
                aria-invalid={!!errors["address"]}
                aria-describedby={errors["address"] ? "error-address" : undefined}
              />
              {error("address")}
            </label>
          </div>
        </fieldset>
      )}
      <div className="form-grid">
        <label className="field">
          <span>Service category{quote && <span aria-hidden="true">&nbsp;*</span>}</span>
          <select
            name="categorySlug"
            value={category}
            onChange={(event) => {
              setCategory(event.target.value);
              setService("");
              setErrors((previous) => ({ ...previous, categorySlug: "", service: "" }));
            }}
            aria-invalid={!!errors["categorySlug"]}
            aria-describedby={errors["categorySlug"] ? "error-categorySlug" : undefined}
            required={quote}
          >
            <option value="">Select a category{quote ? "" : " (optional)"}</option>
            {serviceCategories.map((item) => (
              <option key={item.slug} value={item.slug}>
                {item.title}
              </option>
            ))}
          </select>
          {error("categorySlug")}
        </label>
        <label className="field">
          <span>
            Service
            {quote && category !== "preventive-maintenance" && (
              <span aria-hidden="true">&nbsp;*</span>
            )}
          </span>
          <select
            name="service"
            value={service}
            onChange={(event) => setService(event.target.value)}
            disabled={!category || category === "preventive-maintenance"}
            aria-invalid={!!errors["service"]}
            aria-describedby={errors["service"] ? "error-service" : undefined}
            required={quote && category !== "preventive-maintenance"}
          >
            <option value="">
              {category === "preventive-maintenance"
                ? "Describe your requirement below"
                : "Select a service"}
            </option>
            {options.map((item) => (
              <option key={item.slug} value={item.slug}>
                {item.title}
              </option>
            ))}
          </select>
          {category === "preventive-maintenance" && (
            <small>
              No additional services are confirmed in this category yet. Describe your needs below.
            </small>
          )}
          {error("service")}
        </label>
      </div>
      {quote && (
        <fieldset className="form-fieldset">
          <legend>Timing and budget (optional)</legend>
          <div className="form-grid">
            <label className="field">
              Budget context
              <select name="budget">
                <option value="">Prefer to discuss</option>
                <option>Assessment required</option>
                <option>Budget already allocated</option>
              </select>
            </label>
            <label className="field">
              Preferred timing
              <select name="timing">
                <option value="">Flexible</option>
                <option>As soon as practical</option>
                <option>Within a month</option>
                <option>Planning a future project</option>
              </select>
            </label>
          </div>
        </fieldset>
      )}
      <label className="field">
        <span>
          {quote ? "Project details" : "Your message"}
          <span aria-hidden="true">&nbsp;*</span>
        </span>
        <textarea
          name="message"
          maxLength={2000}
          placeholder="Describe your property and the support you need…"
          aria-invalid={!!errors["message"]}
          aria-describedby={errors["message"] ? "error-message" : undefined}
          required
          onChange={(event) => setMessageLength(event.currentTarget.value.length)}
        />
        <span className="character-counter" aria-live="polite">
          {messageLength} / 2000
        </span>
        {error("message")}
      </label>
      <label className="form-checkbox">
        <input
          type="checkbox"
          name="consent"
          required
          aria-invalid={!!errors["consent"]}
          aria-describedby={errors["consent"] ? "error-consent" : undefined}
        />
        <span>
          I understand this is a demonstration and my information will not be sent or saved. I have
          read the{" "}
          <Link to="/privacy-policy" className="text-link">
            Privacy Policy
          </Link>
          .
        </span>
      </label>
      {error("consent")}
      <button className="button" type="submit">
        Prepare demonstration {quote ? "quote" : "enquiry"} <ArrowUpRight size={17} />
      </button>
    </form>
  );
}
