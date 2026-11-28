"use client";

import { useEffect, useState } from "react";
import { createContactMailto, sendWebsiteInquiry } from "@/lib/website-contact";

const roleOptions = [
  "Blockchain engineer",
  "Smart contract / Solidity developer",
  "Web3 frontend developer",
  "Frontend engineer",
  "Backend engineer",
  "Cloud & DevOps engineer",
  "AI & data engineer",
  "QA automation engineer",
  "Other / not sure",
];

const inputClass =
  "mt-2 h-12 w-full rounded-[12px] border border-white/15 bg-white/[.06] px-4 text-[14px] text-white outline-none transition placeholder:text-white/30 focus:border-brand focus:ring-4 focus:ring-brand/10";
const labelClass = "block text-[12px] font-bold text-white/75";

export default function DeveloperRequestForm() {
  const [message, setMessage] = useState("");
  const [draftHref, setDraftHref] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [selectedRole, setSelectedRole] = useState("");

  useEffect(() => {
    const requestedRole = new URLSearchParams(window.location.search).get(
      "role",
    );
    if (roleOptions.includes(requestedRole)) setSelectedRole(requestedRole);
  }, []);

  async function submitRequest(event) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const values = new FormData(form);
    const subject = `Developer request — ${values.get("role")}`;
    const fields = Object.fromEntries(values.entries());
    const body = [
      `Name: ${values.get("name")}`,
      `Work email: ${values.get("email")}`,
      `Company: ${values.get("company")}`,
      `Role: ${values.get("role")}`,
      `Experience: ${values.get("experience")}`,
      `Engagement length: ${values.get("duration")}`,
      `Hours per week: ${values.get("hours")}`,
      "",
      "Project details:",
      values.get("details"),
    ].join("\n");
    setIsSubmitting(true);
    setDraftHref("");
    setMessage("Sending your developer request…");
    try {
      await sendWebsiteInquiry({
        source: "Hire a Developer",
        subject,
        email: values.get("email"),
        fields,
      });
      setMessage("Your developer request has been sent. We’ll be in touch soon.");
      form.reset();
      setSelectedRole("");
    } catch (error) {
      setMessage(error.message);
      setDraftHref(createContactMailto(subject, body));
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form
      data-standalone-submit
      onSubmit={submitRequest}
      className="rounded-[24px] border border-white/10 bg-white/[.055] p-5 sm:p-8"
      aria-describedby="request-note request-status"
    >
      <div className="mb-7 flex items-center justify-between gap-4 border-b border-white/10 pb-5">
        <div>
          <h3 className="font-display text-[20px] font-bold">
            Developer request
          </h3>
          <p className="mt-1 text-[12px] text-white/45">
            About 2 minutes · no commitment
          </p>
        </div>
        <span className="rounded-full border border-white/10 px-3 py-1.5 font-mono text-[9px] uppercase tracking-[.12em] text-white/50">
          01 / Request
        </span>
      </div>

      <div className="grid gap-x-4 gap-y-5 sm:grid-cols-2">
        <label className={labelClass}>
          Your name <span className="text-brand">*</span>
          <input
            className={inputClass}
            name="name"
            autoComplete="name"
            placeholder="Jane Smith"
            required
          />
        </label>
        <label className={labelClass}>
          Work email <span className="text-brand">*</span>
          <input
            className={inputClass}
            name="email"
            autoComplete="email"
            type="email"
            placeholder="jane@company.com"
            required
          />
        </label>
        <label className={labelClass}>
          Company <span className="text-brand">*</span>
          <input
            className={inputClass}
            name="company"
            autoComplete="organization"
            placeholder="Your company"
            required
          />
        </label>
        <label className={labelClass}>
          Developer role <span className="text-brand">*</span>
          <select
            className={`${inputClass} appearance-none`}
            name="role"
            value={selectedRole}
            onChange={(event) => setSelectedRole(event.target.value)}
            required
          >
            <option className="text-ink" value="">
              Select a role
            </option>
            {roleOptions.map((role) => (
              <option className="text-ink" key={role}>
                {role}
              </option>
            ))}
          </select>
        </label>
        <label className={labelClass}>
          Experience level
          <select className={`${inputClass} appearance-none`} name="experience">
            <option className="text-ink">Open to recommendation</option>
            <option className="text-ink">Mid-level (3–5 years)</option>
            <option className="text-ink">Senior (5+ years)</option>
            <option className="text-ink">Lead / specialist</option>
          </select>
        </label>
        <label className={labelClass}>
          Expected duration
          <select className={`${inputClass} appearance-none`} name="duration">
            <option className="text-ink">Not sure yet</option>
            <option className="text-ink">Under 1 month</option>
            <option className="text-ink">1–3 months</option>
            <option className="text-ink">3–6 months</option>
            <option className="text-ink">6+ months</option>
          </select>
        </label>
        <label className={labelClass}>
          Hours per week
          <select className={`${inputClass} appearance-none`} name="hours">
            <option className="text-ink">Not sure yet</option>
            <option className="text-ink">Up to 20 hours</option>
            <option className="text-ink">20–30 hours</option>
            <option className="text-ink">30–40 hours</option>
            <option className="text-ink">More than 40 hours</option>
          </select>
        </label>
        <label className={`${labelClass} sm:col-span-2`}>
          What should the developer work on?{" "}
          <span className="text-brand">*</span>
          <textarea
            className={`${inputClass} min-h-[116px] py-3`}
            name="details"
            placeholder="A little about the project, skills needed, start date or anything else that will help us find the right match."
            minLength={12}
            required
          />
        </label>
      </div>

      <label className="mt-5 flex cursor-pointer items-start gap-3 text-[12px] leading-relaxed text-white/55">
        <input
          className="mt-1 h-4 w-4 accent-[#05cf45]"
          type="checkbox"
          required
        />
        <span>
          I agree that Nuvoryx may use these details to respond to my request.
          See the{" "}
          <a
            className="text-white underline decoration-brand underline-offset-2"
            href="/privacy"
          >
            Privacy Policy
          </a>
          . <span className="text-brand">*</span>
        </span>
      </label>

      <div className="mt-7 flex flex-col gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={isSubmitting}
          className="group inline-flex h-13 min-h-13 items-center justify-center gap-3 rounded-full bg-brand px-6 py-3 font-display text-[13px] font-bold text-ink transition hover:shadow-[0_10px_35px_-12px_rgba(5,207,69,.9)]"
        >
          {isSubmitting ? "Sending request…" : "Request a match"}{" "}
          <span
            aria-hidden="true"
            className="transition-transform group-hover:translate-x-1"
          >
            →
          </span>
        </button>
        <span
          id="request-note"
          className="text-[11px] leading-relaxed text-white/40"
        >
          Your request is sent securely to the Nuvoryx team.
        </span>
      </div>
      <p
        id="request-status"
        role="status"
        aria-live="polite"
        className="mt-4 min-h-5 text-[12px] text-brand"
      >
        {message}
        {draftHref ? (
          <>
            {" "}
            <a
              className="font-bold underline underline-offset-2"
              href={draftHref}
            >
              Open an email draft instead.
            </a>
          </>
        ) : null}
      </p>
    </form>
  );
}
