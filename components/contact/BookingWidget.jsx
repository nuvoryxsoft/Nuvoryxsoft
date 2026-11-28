"use client";

import { useEffect, useState } from "react";
import { createContactMailto, sendWebsiteInquiry } from "@/lib/website-contact";

const TIMES = ["09:00", "10:30", "13:00", "14:30", "16:00"];

function dateKey(date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

function getUpcomingWeekdays(fromDate) {
  const days = [];
  const date = new Date(fromDate);
  date.setHours(12, 0, 0, 0);
  date.setDate(date.getDate() + 1);

  while (days.length < 5) {
    const weekday = date.getDay();
    if (weekday !== 0 && weekday !== 6) days.push(new Date(date));
    date.setDate(date.getDate() + 1);
  }

  return days;
}

function formatDate(date, options) {
  return new Intl.DateTimeFormat(undefined, options).format(date);
}

export default function BookingWidget() {
  const [days, setDays] = useState([]);
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [timeZone, setTimeZone] = useState("");
  const [requestStatus, setRequestStatus] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [useDraftFallback, setUseDraftFallback] = useState(false);

  useEffect(() => {
    setDays(getUpcomingWeekdays(new Date()));
    setTimeZone(
      Intl.DateTimeFormat().resolvedOptions().timeZone || "local time",
    );
  }, []);

  const selectedDay = days.find((day) => dateKey(day) === selectedDate);
  const monthLabel = selectedDay
    ? formatDate(selectedDay, { month: "long", year: "numeric" })
    : days[0]
      ? formatDate(days[0], { month: "long", year: "numeric" })
      : "Loading dates";
  const emailBody = selectedDay
    ? `Hello Nuvoryx team,\n\nI would like to request a 30-minute consultation on ${formatDate(selectedDay, { weekday: "long", month: "long", day: "numeric", year: "numeric" })} at ${selectedTime} (${timeZone}).\n\nPlease confirm whether this time is available.\n\nThank you.`
    : "";
  const requestHref =
    selectedDay && selectedTime
      ? createContactMailto("Consultation time request", emailBody)
      : undefined;

  async function sendTimeRequest() {
    if (!selectedDay || !selectedTime || isSending) return;
    setIsSending(true);
    setUseDraftFallback(false);
    setRequestStatus("Sending your preferred time to Nuvoryx…");
    try {
      await sendWebsiteInquiry({
        source: "Consultation booking request",
        subject: "Consultation time request",
        fields: {
          "Preferred date": formatDate(selectedDay, {
            weekday: "long",
            month: "long",
            day: "numeric",
            year: "numeric",
          }),
          "Preferred time": selectedTime,
          "Time zone": timeZone,
        },
      });
      setRequestStatus("Your preferred time was sent. We’ll confirm availability by email.");
    } catch (error) {
      setRequestStatus(error.message);
      setUseDraftFallback(true);
    } finally {
      setIsSending(false);
    }
  }

  return (
    <div className="rounded-[28px] border border-line bg-white p-6 shadow-soft md:p-8">
      <div className="flex items-center gap-4">
        <img
          alt="Ethan Brooks"
          className="h-14 w-14 rounded-2xl object-cover"
          src="/agency-assets/d7422bed27487716b559bb42b8b297972b5209268cdead958a64a38f19ae7c18.jpg"
        />
        <div>
          <div className="font-display text-[18px] font-bold">
            Request a call
          </div>
          <div className="flex items-center gap-3 text-[13.5px] text-muted">
            <span className="inline-flex items-center gap-1">30 min</span>
            <span className="inline-flex items-center gap-1">Google Meet</span>
          </div>
        </div>
      </div>

      <div className="mt-6 font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
        {monthLabel}
      </div>
      {days.length ? (
        <div
          className="mt-3 grid grid-cols-5 gap-2"
          aria-label="Choose a preferred day"
        >
          {days.map((day) => {
            const key = dateKey(day);
            const selected = selectedDate === key;
            return (
              <button
                key={key}
                type="button"
                aria-label={`Preferred day: ${formatDate(day, { weekday: "long", month: "long", day: "numeric", year: "numeric" })}`}
                aria-pressed={selected}
                onClick={() => {
                  setSelectedDate(key);
                  setSelectedTime("");
                }}
                className={`rounded-xl py-3 text-center text-[13px] font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest ${selected ? "bg-forest text-white" : "bg-paper hover:bg-ink/10"}`}
              >
                <span className="block opacity-70">
                  {formatDate(day, { weekday: "short" })}
                </span>
                <span className="font-display text-[18px]">
                  {day.getDate()}
                </span>
              </button>
            );
          })}
        </div>
      ) : (
        <p
          className="mt-3 rounded-xl bg-paper px-4 py-5 text-sm text-muted"
          role="status"
        >
          Preparing local dates…
        </p>
      )}

      <fieldset className="mt-4" disabled={!selectedDate}>
        <legend className="mb-2 text-[13px] font-semibold text-ink">
          Preferred time{timeZone ? ` · ${timeZone}` : ""}
        </legend>
        <div className="grid grid-cols-3 gap-2 sm:grid-cols-5">
          {TIMES.map((time) => (
            <button
              key={time}
              type="button"
              aria-pressed={selectedTime === time}
              onClick={() => setSelectedTime(time)}
              className={`rounded-xl border py-2.5 text-[14px] font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest disabled:cursor-not-allowed disabled:border-transparent disabled:bg-paper disabled:text-ink/30 ${selectedTime === time ? "border-forest bg-forest text-white" : "border-line hover:border-ink"}`}
            >
              {time}
            </button>
          ))}
        </div>
      </fieldset>

      {requestHref ? (
        <button
          type="button"
          onClick={sendTimeRequest}
          disabled={isSending}
          className="mt-6 inline-flex h-[52px] w-full items-center justify-between rounded-full bg-brand pl-6 pr-3 text-[14.5px] font-bold text-ink shadow-[0_12px_32px_-14px_rgba(5,207,69,0.75)] transition hover:shadow-[0_18px_44px_-12px_rgba(5,207,69,0.95)]"
        >
          <span>{isSending ? "Sending request…" : "Request this time by email"}</span>
          <span
            aria-hidden="true"
            className="grid h-[42px] w-[42px] place-items-center rounded-full bg-forest text-white"
          >
            →
          </span>
        </button>
      ) : (
        <button
          type="button"
          disabled
          className="mt-6 inline-flex h-[52px] w-full items-center justify-between rounded-full bg-brand pl-6 pr-3 text-[14.5px] font-bold text-ink opacity-45"
        >
          <span>Select a day and time</span>
          <span
            aria-hidden="true"
            className="grid h-[42px] w-[42px] place-items-center rounded-full bg-forest text-white"
          >
            →
          </span>
        </button>
      )}
      <p
        className="mt-3 text-center text-[12.5px] text-muted"
        aria-live="polite"
      >
        {requestStatus || "Choose a preferred time. We’ll confirm availability by email; this does not book a meeting yet."}
      </p>
      {useDraftFallback && !isSending && requestHref ? (
        <p className="mt-2 text-center text-[12px] text-muted">
          <a className="font-bold underline" href={requestHref}>
            Open an email draft instead.
          </a>
        </p>
      ) : null}
    </div>
  );
}
