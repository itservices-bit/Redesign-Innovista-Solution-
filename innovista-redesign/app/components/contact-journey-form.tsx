"use client";

import { useState, type FormEvent } from "react";
import PhoneField from "./phone-field";
import { isValidPhone } from "../lib/phone";

const serviceOptions = [
  "SEO",
  "Pay-per-click marketing",
  "Email marketing",
  "Social media marketing",
  "Analytics & tracking",
  "Content writing",
  "Website design",
  "E-commerce website design",
  "Dynamic website design",
  "Web development",
  "Online branding",
  "I am not sure yet",
];

const countryOptions = [
  "India",
  "United States",
  "United Kingdom",
  "United Arab Emirates",
  "Canada",
  "Australia",
  "Other",
];

const steps = ["Service", "Budget", "Details"];

export function ContactJourneyForm() {
  const [step, setStep] = useState(0);
  const [service, setService] = useState("");
  const [budgetChoice, setBudgetChoice] = useState<"estimate" | "range">("estimate");
  const [budget, setBudget] = useState("");
  const [sentToEmail, setSentToEmail] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  function validateDetails(formData: FormData): boolean {
    const next: Record<string, string> = {};

    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const phone = String(formData.get("phone") ?? "").trim();
    const company = String(formData.get("company") ?? "").trim();
    const country = String(formData.get("country") ?? "").trim();
    const zip = String(formData.get("zip") ?? "").trim();
    const state = String(formData.get("state") ?? "").trim();
    const city = String(formData.get("city") ?? "").trim();
    const website = String(formData.get("website") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();

    if (!name) next.name = "Please enter your name.";
    if (!email) next.email = "Please enter your work email.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = "Please enter a valid email address.";

    if (!phone) next.phone = "Please enter your phone number.";
    else if (!isValidPhone(phone)) next.phone = "Please enter a valid phone number.";

    if (!company) next.company = "Please enter your company name.";
    if (!country) next.country = "Please select a country.";

    if (!zip) next.zip = "Please enter your ZIP / PIN code.";
    else if (country === "India" && !/^\d{6}$/.test(zip)) next.zip = "Indian PIN code must be exactly 6 digits.";
    else if (country !== "India" && !/^[A-Za-z0-9]{3,10}$/.test(zip)) next.zip = "ZIP code must be 3–10 letters or digits.";

    if (!state) next.state = "Please enter your state.";
    if (!city) next.city = "Please enter your city.";

    if (!message) next.message = "Please tell us what you would like to achieve.";

    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    if (!validateDetails(formData)) return;

    const details = [
      `Service: ${service}`,
      `Budget: ${budgetChoice === "range" ? `USD ${budget}` : "Please help me estimate"}`,
      `Name: ${formData.get("name")}`,
      `Email: ${formData.get("email")}`,
      `Phone: ${formData.get("phone") || "Not provided"}`,
      `Company: ${formData.get("company") || "Not provided"}`,
      `Country: ${formData.get("country") || "Not provided"}`,
      `ZIP / PIN: ${formData.get("zip") || "Not provided"}`,
      `State: ${formData.get("state") || "Not provided"}`,
      `City: ${formData.get("city") || "Not provided"}`,
      `Website: ${formData.get("website") || "Not provided"}`,
      "",
      `Project details: ${formData.get("message")}`,
    ].join("\n");

    window.location.href = `mailto:itservices@innovistasolution.net?subject=${encodeURIComponent(`New enquiry: ${service}`)}&body=${encodeURIComponent(details)}`;
    setSentToEmail(true);
  }

  function fieldError(name: string) {
    return errors[name] ? <span className="field-error" key={name}>{errors[name]}</span> : null;
  }

  return (
    <div className="contact-journey">
      <div className="journey-progress" role="group" aria-label={`Step ${step + 1} of ${steps.length}`}>
        {steps.map((label, index) => (
          <div className={`journey-progress-step${index <= step ? " is-current" : ""}`} key={label}>
            <span>{index + 1}</span><b>{label}</b>
          </div>
        ))}
      </div>

      {sentToEmail ? (
        <div className="journey-confirmation" role="status">
          <h3>Your enquiry is ready.</h3>
          <p>Your email app should open with the details filled in. Send that email to reach the Innovista Solution team.</p>
          <button className="journey-text-button" type="button" onClick={() => setSentToEmail(false)}>Edit your enquiry</button>
        </div>
      ) : (
        <form onSubmit={handleSubmit}>
          {step === 0 && (
            <div className="journey-fields">
              <h3>What would you like help with?</h3>
              <label htmlFor="enquiry-service">Choose a service</label>
              <select id="enquiry-service" value={service} onChange={(event) => setService(event.target.value)} required>
                <option value="" disabled>Select a service</option>
                {serviceOptions.map((option) => <option key={option}>{option}</option>)}
              </select>
              <button className="button button-lime journey-next" type="button" disabled={!service} onClick={() => setStep(1)}>Continue <span aria-hidden="true">→</span></button>
            </div>
          )}

          {step === 1 && (
            <div className="journey-fields">
              <h3>What budget are you considering?</h3>
              <p className="journey-hint">A rough range helps us recommend a suitable approach. You can ask us to help estimate it.</p>
              <label className="journey-choice"><input type="radio" name="budget-choice" checked={budgetChoice === "estimate"} onChange={() => setBudgetChoice("estimate")} /> I&apos;d like help estimating</label>
              <label className="journey-choice"><input type="radio" name="budget-choice" checked={budgetChoice === "range"} onChange={() => setBudgetChoice("range")} /> I have a budget range</label>
              {budgetChoice === "range" && (
                <label htmlFor="enquiry-budget">Approximate monthly budget (USD)
                  <div className="budget-input-wrap"><span className="budget-prefix">$</span>
                    <input id="enquiry-budget" type="number" min="1" step="1" inputMode="numeric" placeholder="Enter an approximate amount" value={budget} onChange={(event) => setBudget(event.target.value)} required />
                  </div>
                </label>
              )}
              <div className="journey-button-row"><button className="journey-text-button" type="button" onClick={() => setStep(0)}>Back</button><button className="button button-lime" type="button" disabled={budgetChoice === "range" && !budget} onClick={() => setStep(2)}>Continue <span aria-hidden="true">→</span></button></div>
            </div>
          )}

          {step === 2 && (
            <div className="journey-fields">
              <h3>Tell us a little about your project.</h3>
              <div className="journey-details-grid">
                <label htmlFor="enquiry-name">Name <span className="required">*</span>
                  <input id="enquiry-name" name="name" autoComplete="name" placeholder="John Doe" required />
                </label>
                <label htmlFor="enquiry-email">Work email <span className="required">*</span>
                  <input id="enquiry-email" name="email" type="email" autoComplete="email" placeholder="john@company.com" required />
                </label>
                <PhoneField id="enquiry-phone" placeholder="+91 98765 43210" error={errors.phone} />
                <label htmlFor="enquiry-company">Company name <span className="required">*</span>
                  <input id="enquiry-company" name="company" autoComplete="organization" placeholder="Acme Corp" required />
                </label>
                <label htmlFor="enquiry-country">Country <span className="required">*</span>
                  <select id="enquiry-country" name="country" autoComplete="country-name" required>
                    <option value="" disabled>Select a country</option>
                    {countryOptions.map((option) => <option key={option}>{option}</option>)}
                  </select>
                </label>
                <label htmlFor="enquiry-zip">ZIP / PIN code <span className="required">*</span>
                  <input id="enquiry-zip" name="zip" autoComplete="postal-code" placeholder="110001" required />
                </label>
                <label htmlFor="enquiry-state">State <span className="required">*</span>
                  <input id="enquiry-state" name="state" autoComplete="address-level1" placeholder="Delhi" required />
                </label>
                <label htmlFor="enquiry-city">City <span className="required">*</span>
                  <input id="enquiry-city" name="city" autoComplete="address-level2" placeholder="New Delhi" required />
                </label>
                <label style={{ gridColumn: "1 / -1" }} htmlFor="enquiry-website">Website (optional)
                  <input id="enquiry-website" name="website" type="url" autoComplete="url" placeholder="https://example.com" />
                </label>
                {fieldError("name")}
                {fieldError("email")}
                {fieldError("company")}
                {fieldError("country")}
                {fieldError("zip")}
                {fieldError("state")}
                {fieldError("city")}
              </div>
              <label htmlFor="enquiry-message">What would you like to achieve? <span className="required">*</span>
                <textarea id="enquiry-message" name="message" rows={4} placeholder="Describe your goals, timeline, and any specific requirements." required />
              </label>
              <div className="journey-button-row"><button className="journey-text-button" type="button" onClick={() => setStep(1)}>Back</button><button className="button button-lime" type="submit">Prepare enquiry <span aria-hidden="true">↗</span></button></div>
            </div>
          )}
        </form>
      )}
    </div>
  );
}
