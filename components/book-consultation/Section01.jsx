"use client";

import { useState } from "react";
import { createContactMailto, sendWebsiteInquiry } from "@/lib/website-contact";

const services = [
  "AI & Data Innovation",
  "Engineering",
  "Advisory & Strategy",
  "Cybersecurity",
  "Optimization & Quality",
  "Cloud & Infrastructure",
  "Digital Experience",
  "Business Process Services",
];
const stages = [
  "Just an idea",
  "Planning / scoping",
  "Existing product to improve",
  "Need extra capacity",
];
const steps = ["Your project", "Scope & budget", "Your details", "Review"];
const inputClass =
  "mt-2 h-12 w-full rounded-[14px] border border-line bg-white px-4 text-[15px] text-ink outline-none transition focus:border-forest focus:ring-4 focus:ring-brand/20";
const labelClass = "block text-[13.5px] font-bold text-ink";

export default function Section01() {
  const [step, setStep] = useState(1);
  const [selectedServices, setSelectedServices] = useState([]);
  const [stage, setStage] = useState("");
  const [project, setProject] = useState("");
  const [timeline, setTimeline] = useState("");
  const [budget, setBudget] = useState("");
  const [details, setDetails] = useState({
    name: "",
    email: "",
    company: "",
    phone: "",
    consent: false,
  });
  const [error, setError] = useState("");
  const [draftHref, setDraftHref] = useState("");
  const [submissionStatus, setSubmissionStatus] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  function updateDetail(event) {
    const { name, value, checked, type } = event.target;
    setDetails((current) => ({
      ...current,
      [name]: type === "checkbox" ? checked : value,
    }));
    setError("");
  }

  function continueStep(event) {
    event.preventDefault();
    if (step === 1 && (!selectedServices.length || !stage)) {
      setError("Choose at least one service and the stage you’re at.");
      return;
    }
    if (step === 2) {
      if (project.trim().length < 20) {
        setError("Please describe your project in at least 20 characters.");
        return;
      }
      if (!timeline || !budget) {
        setError("Choose an expected timeline and budget range.");
        return;
      }
    }
    if (step === 3) {
      if (!details.name.trim() || !details.company.trim()) {
        setError("Enter your name and company to continue.");
        return;
      }
      if (!/^\S+@\S+\.\S+$/.test(details.email.trim())) {
        setError("Enter a valid work email address.");
        return;
      }
      if (!details.consent) {
        setError("Please agree to the privacy notice to continue.");
        return;
      }
    }
    setError("");
    setStep((current) => Math.min(current + 1, 4));
  }

  async function prepareRequest(event) {
    event.preventDefault();
    const subject = "Consultation request";
    const body = [
      `Name: ${details.name}`,
      `Work email: ${details.email}`,
      `Company: ${details.company}`,
      `Phone: ${details.phone || "Not provided"}`,
      `Services: ${selectedServices.join(", ")}`,
      `Project stage: ${stage}`,
      `Expected timeline: ${timeline}`,
      `Budget range: ${budget}`,
      "",
      "Project details:",
      project,
    ].join("\n");
    setIsSubmitting(true);
    setError("");
    setDraftHref("");
    setSubmissionStatus("Sending your consultation request…");
    try {
      await sendWebsiteInquiry({
        source: "Book Free Consultation",
        subject,
        email: details.email,
        fields: {
          Name: details.name,
          "Work email": details.email,
          Company: details.company,
          Phone: details.phone || "Not provided",
          Services: selectedServices.join(", "),
          "Project stage": stage,
          "Expected timeline": timeline,
          "Budget range": budget,
          "Project details": project,
        },
      });
      setSubmissionStatus("Your consultation request has been sent. We’ll be in touch soon.");
    } catch (sendError) {
      setSubmissionStatus("");
      setError(sendError.message);
      setDraftHref(createContactMailto(subject, body));
    } finally {
      setIsSubmitting(false);
    }
  }

  function toggleService(service) {
    setSelectedServices((current) =>
      current.includes(service)
        ? current.filter((item) => item !== service)
        : [...current, service],
    );
    setError("");
  }

  return (
    <section className="min-h-[calc(100vh-72px)] bg-paper">
      <div className="mx-auto w-full max-w-[1280px] px-5 py-12 md:px-8">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-1.5 text-[13.5px] font-semibold text-muted"
        >
          <a href="/" className="hover:text-ink">
            Home
          </a>
          <span aria-hidden="true">/</span>
          <span className="text-ink">Book a Consultation</span>
        </nav>

        <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_1.6fr]">
          <aside className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-forest to-ink p-8 text-white md:p-10 lg:sticky lg:top-28 lg:self-start">
            <div
              aria-hidden="true"
              className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-brand/30 blur-3xl"
            />
            <div className="relative">
              <span className="inline-flex items-center gap-2 font-mono text-[11.5px] font-medium uppercase tracking-[0.18em] text-white/60">
                <span
                  className="h-1.5 w-1.5 rounded-full bg-brand"
                  aria-hidden="true"
                />
                Free consultation
              </span>
              <h1 className="mt-5 text-[34px] sm:text-[44px]">
                Get a tailored plan in 3 days.
              </h1>
              <p className="mt-4 text-white/70">
                Share a few details about your project. We’ll review your goals
                and follow up to arrange a conversation.
              </p>
              <ul className="mt-8 flex flex-col gap-3 text-[15px]">
                {[
                  "45-minute call with a senior architect",
                  "Written recommendation & estimate",
                  "NDA available on request",
                  "No obligation, ever",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <span className="text-brand" aria-hidden="true">
                      ✓
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-10 flex items-center gap-3 border-t border-white/15 pt-6">
                <div className="flex -space-x-3">
                  {[
                    "/agency-assets/64fc47639d5c3f087c78903c57faf4827168ba7fa8c8cd1e3e86bc6eb4c8f79d.jpg",
                    "/agency-assets/d7422bed27487716b559bb42b8b297972b5209268cdead958a64a38f19ae7c18.jpg",
                    "/agency-assets/c78fe39cfa6d3b8fe9ea80fec6107fd74c9d5f60a871f7a07abcfddfa241218c.jpg",
                  ].map((src) => (
                    <img
                      key={src}
                      alt=""
                      className="h-10 w-10 rounded-full border-2 border-forest object-cover"
                      src={src}
                    />
                  ))}
                </div>
                <div className="text-[13.5px] text-white/70">
                  Our architects reply within 1 business day
                </div>
              </div>
            </div>
          </aside>

          <div className="rounded-[28px] border border-line bg-white p-6 shadow-soft md:p-10">
            <ol
              className="flex items-center gap-2"
              aria-label="Consultation request progress"
            >
              {steps.map((label, index) => {
                const number = index + 1;
                return (
                  <li
                    key={label}
                    className="flex min-w-0 flex-1 items-center gap-2"
                  >
                    <span
                      aria-current={step === number ? "step" : undefined}
                      className={`grid h-8 w-8 shrink-0 place-items-center rounded-full font-display text-[13px] font-bold transition-colors ${step === number ? "bg-brand text-ink" : step > number ? "bg-forest text-white" : "bg-paper text-ink/40"}`}
                    >
                      {step > number ? "✓" : number}
                    </span>
                    <span
                      className={`hidden truncate text-[13px] font-bold md:block ${step === number ? "text-ink" : "text-muted"}`}
                    >
                      {label}
                    </span>
                    {number < steps.length && (
                      <span className="h-[2px] min-w-2 flex-1 rounded-full bg-line" />
                    )}
                  </li>
                );
              })}
            </ol>
            <div className="mt-3 h-1 overflow-hidden rounded-full bg-paper md:hidden">
              <div
                className="h-full bg-brand transition-all"
                style={{ width: `${step * 25}%` }}
              />
            </div>

            <form data-standalone-submit noValidate onSubmit={prepareRequest}>
              <div className="mt-10 min-h-[370px] animate-fade-up" key={step}>
                {step === 1 && (
                  <div className="flex flex-col gap-8">
                    <fieldset>
                      <legend className="text-[24px] font-semibold">
                        What can we help with?
                      </legend>
                      <p className="mt-1 text-[14.5px] text-muted">
                        Select all that apply.
                      </p>
                      <div className="mt-5 grid gap-2 sm:grid-cols-2">
                        {services.map((service) => {
                          const selected = selectedServices.includes(service);
                          return (
                            <button
                              key={service}
                              type="button"
                              aria-pressed={selected}
                              onClick={() => toggleService(service)}
                              className={`flex items-center gap-2 rounded-2xl border px-4 py-3 text-left text-[14.5px] font-bold transition-all ${selected ? "border-forest bg-forest text-white" : "border-line bg-white hover:border-ink/40"}`}
                            >
                              <span
                                aria-hidden="true"
                                className={`grid h-5 w-5 shrink-0 place-items-center rounded-md border-2 ${selected ? "border-brand bg-brand text-ink" : "border-ink/20"}`}
                              >
                                {selected ? "✓" : ""}
                              </span>
                              {service}
                            </button>
                          );
                        })}
                      </div>
                    </fieldset>
                    <fieldset>
                      <legend className="text-[18px] font-semibold">
                        Where are you today?
                      </legend>
                      <div className="mt-4 grid gap-2 sm:grid-cols-2">
                        {stages.map((item) => (
                          <button
                            key={item}
                            type="button"
                            aria-pressed={stage === item}
                            onClick={() => {
                              setStage(item);
                              setError("");
                            }}
                            className={`flex items-center gap-2 rounded-2xl border px-4 py-3 text-left text-[14.5px] font-bold transition-all ${stage === item ? "border-forest bg-forest text-white" : "border-line bg-white hover:border-ink/40"}`}
                          >
                            <span
                              aria-hidden="true"
                              className={`grid h-5 w-5 shrink-0 place-items-center rounded-full border-2 ${stage === item ? "border-brand bg-brand" : "border-ink/20"}`}
                            />
                            {item}
                          </button>
                        ))}
                      </div>
                    </fieldset>
                  </div>
                )}

                {step === 2 && (
                  <div className="flex flex-col gap-5">
                    <div>
                      <h2 className="text-[24px]">Scope &amp; budget</h2>
                      <p className="mt-1 text-[14.5px] text-muted">
                        A rough estimate is fine. We’ll confirm details
                        together.
                      </p>
                    </div>
                    <label className={labelClass}>
                      What are you looking to build or improve? *
                      <textarea
                        className={`${inputClass} min-h-32 py-3`}
                        minLength={20}
                        value={project}
                        onChange={(event) => {
                          setProject(event.target.value);
                          setError("");
                        }}
                        placeholder="Describe the goal, key requirements or challenge…"
                      />
                    </label>
                    <div className="grid gap-5 sm:grid-cols-2">
                      <label className={labelClass}>
                        When would you like to start? *
                        <select
                          className={inputClass}
                          value={timeline}
                          onChange={(event) => {
                            setTimeline(event.target.value);
                            setError("");
                          }}
                        >
                          <option value="">Choose a timeline</option>
                          <option>As soon as possible</option>
                          <option>Within 1–3 months</option>
                          <option>Within 3–6 months</option>
                          <option>More than 6 months</option>
                          <option>Just exploring</option>
                        </select>
                      </label>
                      <label className={labelClass}>
                        Estimated budget *
                        <select
                          className={inputClass}
                          value={budget}
                          onChange={(event) => {
                            setBudget(event.target.value);
                            setError("");
                          }}
                        >
                          <option value="">Choose a range</option>
                          <option>Under $25k</option>
                          <option>$25k–$75k</option>
                          <option>$75k–$250k</option>
                          <option>$250k–$1M</option>
                          <option>$1M+</option>
                          <option>Not sure yet</option>
                        </select>
                      </label>
                    </div>
                  </div>
                )}

                {step === 3 && (
                  <div className="flex flex-col gap-5">
                    <div>
                      <h2 className="text-[24px]">Your details</h2>
                      <p className="mt-1 text-[14.5px] text-muted">
                        Who should we contact about this project?
                      </p>
                    </div>
                    <div className="grid gap-5 sm:grid-cols-2">
                      <label className={labelClass}>
                        Full name *
                        <input
                          className={inputClass}
                          name="name"
                          autoComplete="name"
                          value={details.name}
                          onChange={updateDetail}
                        />
                      </label>
                      <label className={labelClass}>
                        Work email *
                        <input
                          className={inputClass}
                          name="email"
                          autoComplete="email"
                          type="email"
                          value={details.email}
                          onChange={updateDetail}
                        />
                      </label>
                      <label className={labelClass}>
                        Company *
                        <input
                          className={inputClass}
                          name="company"
                          autoComplete="organization"
                          value={details.company}
                          onChange={updateDetail}
                        />
                      </label>
                      <label className={labelClass}>
                        Phone{" "}
                        <span className="font-normal text-muted">
                          (optional)
                        </span>
                        <input
                          className={inputClass}
                          name="phone"
                          autoComplete="tel"
                          type="tel"
                          value={details.phone}
                          onChange={updateDetail}
                        />
                      </label>
                    </div>
                    <label className="mt-2 flex items-start gap-3 text-[13px] leading-relaxed text-muted">
                      <input
                        className="mt-1 h-4 w-4 accent-[#05cf45]"
                        name="consent"
                        type="checkbox"
                        checked={details.consent}
                        onChange={updateDetail}
                      />
                      <span>
                        I agree Nuvoryx may use these details to respond to my
                        request. See the{" "}
                        <a
                          className="font-bold text-ink underline underline-offset-2"
                          href="/privacy"
                        >
                          Privacy Policy
                        </a>
                        . *
                      </span>
                    </label>
                  </div>
                )}

                {step === 4 && (
                  <div>
                    <h2 className="text-[24px]">Review your request</h2>
                    <p className="mt-1 text-[14.5px] text-muted">
                      Check the details before sending your request.
                    </p>
                    <dl className="mt-6 divide-y divide-line rounded-2xl border border-line px-5">
                      {[
                        ["Services", selectedServices.join(", ")],
                        ["Project stage", stage],
                        ["Project", project],
                        ["Timeline", timeline],
                        ["Budget", budget],
                        ["Name", details.name],
                        ["Email", details.email],
                        ["Company", details.company],
                        ["Phone", details.phone || "Not provided"],
                      ].map(([label, value]) => (
                        <div
                          key={label}
                          className="grid gap-1 py-3 sm:grid-cols-[130px_1fr]"
                        >
                          <dt className="text-[12px] font-bold uppercase tracking-wide text-muted">
                            {label}
                          </dt>
                          <dd className="break-words text-[14px] text-ink">
                            {value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                )}
              </div>

              {error && (
                <p
                  role="alert"
                  className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-[13px] font-semibold text-red-700"
                >
                  {error}
                </p>
              )}
              {draftHref && (
                <p role="status" className="mt-4 text-[13px] text-forest">
                  {error}{" "}
                  <a
                    className="font-bold underline underline-offset-2"
                    href={draftHref}
                  >
                    Open an email draft instead
                  </a>
                </p>
              )}
              {submissionStatus && (
                <p role="status" aria-live="polite" className="mt-4 text-[13px] text-forest">
                  {submissionStatus}
                </p>
              )}

              <div className="mt-10 flex items-center justify-between gap-4 border-t border-line pt-6">
                <button
                  type="button"
                  disabled={step === 1}
                  onClick={() => {
                    setError("");
                    setDraftHref("");
                    setStep((current) => Math.max(current - 1, 1));
                  }}
                  className="flex items-center gap-2 text-[14.5px] font-bold text-ink/70 transition hover:text-ink disabled:cursor-not-allowed disabled:opacity-30"
                >
                  ← <span>Back</span>
                </button>
                <span className="hidden text-[13px] text-muted sm:block">
                  Step {step} of 4
                </span>
                {step < 4 ? (
                  <button
                    type="button"
                    onClick={continueStep}
                    className="inline-flex h-[52px] items-center gap-4 rounded-full bg-brand pl-6 pr-2 text-[14.5px] font-bold text-ink shadow-[0_12px_32px_-14px_rgba(5,207,69,0.75)] transition hover:shadow-[0_18px_44px_-12px_rgba(5,207,69,0.95)]"
                  >
                    <span>Continue</span>
                    <span
                      aria-hidden="true"
                      className="grid h-[42px] w-[42px] place-items-center rounded-full bg-forest text-white"
                    >
                      →
                    </span>
                  </button>
                ) : (
                  <button
                    type="submit"
                    disabled={isSubmitting || Boolean(submissionStatus)}
                    className="inline-flex h-[52px] items-center gap-4 rounded-full bg-brand pl-6 pr-2 text-[14.5px] font-bold text-ink shadow-[0_12px_32px_-14px_rgba(5,207,69,0.75)] transition hover:shadow-[0_18px_44px_-12px_rgba(5,207,69,0.95)]"
                  >
                    <span>{isSubmitting ? "Sending request…" : submissionStatus ? "Request sent" : "Send request"}</span>
                    <span
                      aria-hidden="true"
                      className="grid h-[42px] w-[42px] place-items-center rounded-full bg-forest text-white"
                    >
                      →
                    </span>
                  </button>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
