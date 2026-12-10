import { useState, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { contactSchema, quoteSchema } from "../lib/form-validation";
import { services, districts } from "../data/content";
export function EnquiryForm({ quote = false }: { quote?: boolean }) {
  const [done, setDone] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [messageLength, setMessageLength] = useState(0);
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    const result = (quote ? quoteSchema : contactSchema).safeParse({
      ...data,
      consent: data["consent"] === "on",
    });
    if (!result.success) {
      const next: Record<string, string> = {};
      for (const i of result.error.issues) next[String(i.path[0])] = i.message;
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
  if (done)
    return (
      <div className="form-panel success-panel" role="status">
        <CheckCircle2 size={45} />
        <h2>Demo enquiry prepared.</h2>
        <p>
          Your information has not been sent to EcoNex. This website demonstrates the request
          process only.
        </p>
        <p>
          To make a real enquiry, call{" "}
          <a className="text-link" href="tel:+14164538380">
            +1 (416) 453-8380
          </a>
          .
        </p>
        <button className="button outline" onClick={() => setDone(false)}>
          Prepare another demo enquiry
        </button>
      </div>
    );
  return (
    <form className="form-panel" onSubmit={submit} noValidate>
      <h2>{quote ? "Tell us about your project." : "Let’s start a conversation."}</h2>
      <div className="draft-notice">
        Frontend demonstration only. This form does not send messages to EcoNex. For a real enquiry,
        call +94 71 111 1111.
      </div>
      <div className="form-grid">
        <label className="field">
          Full name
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
          Phone number
          <input
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="0712345678"
            maxLength={13}
            aria-invalid={!!errors["phone"]}
            required
          />
          {error("phone")}
        </label>
      </div>
      <label className="field">
        Email address
        <input
          type="email"
          name="email"
          autoComplete="email"
          maxLength={255}
          aria-invalid={!!errors["email"]}
          required
        />
        {error("email")}
      </label>
      {quote && (
        <fieldset className="form-fieldset">
          <legend>Project context</legend>
          <label className="field">
            Company name (optional)
            <input name="company" maxLength={100} />
            {error("company")}
          </label>
          <div className="form-grid">
            <label className="field">
              Property type
              <select name="property">
                <option value="">Select property type</option>
                {["Residential", "Commercial", "Other"].map((x) => (
                  <option key={x}>{x}</option>
                ))}
              </select>
              {error("property")}
            </label>
            <label className="field">
              District
              <select name="district">
                <option value="">Select a district</option>
                {districts.map((x) => (
                  <option key={x}>{x}</option>
                ))}
              </select>
              {error("district")}
            </label>
          </div>
        </fieldset>
      )}
      <label className="field">
        Service required
        <select name="service">
          <option value="">Select a service{quote ? "" : " (optional)"}</option>
          {services.map((s) => (
            <option key={s.slug} value={s.slug}>
              {s.title}
            </option>
          ))}
          {quote && <option value="multiple">Multiple services / maintenance plan</option>}
        </select>
        {error("service")}
      </label>
      {quote && (
        <fieldset className="form-fieldset">
          <legend>Timing and budget</legend>
          <div className="form-grid">
            <label className="field">
              Budget (optional)
              <select name="budget">
                <option value="">Prefer to discuss</option>
                <option>Assessment required</option>
                <option>Budget already allocated</option>
              </select>
            </label>
            <label className="field">
              Preferred timing (optional)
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
        {quote ? "Project details" : "Your message"}
        <textarea
          name="message"
          maxLength={2000}
          placeholder="Describe your property and the support you need…"
          aria-invalid={!!errors["message"]}
          required
          onChange={(event) => setMessageLength(event.currentTarget.value.length)}
        />
        <span className="character-counter" aria-live="polite">
          {messageLength} / 2000
        </span>
        {error("message")}
      </label>
      <label className="form-checkbox">
        <input type="checkbox" name="consent" required />
        <span>
          I understand this is a demonstration and my enquiry will not be sent. I have read the{" "}
          <Link to="/privacy-policy" className="text-link">
            Privacy Policy
          </Link>
          .
        </span>
      </label>
      {errors["consent"] && (
        <p className="error-banner" role="alert">
          {errors["consent"]}
        </p>
      )}
      <button className="button" type="submit">
        Prepare demo {quote ? "quote request" : "enquiry"} <ArrowUpRight size={17} />
      </button>
    </form>
  );
}
