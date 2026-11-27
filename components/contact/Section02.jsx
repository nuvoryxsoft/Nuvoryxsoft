import BookingWidget from "./BookingWidget";

export default function Section02() {
  return (
    <section className="relative bg-white py-20 text-ink md:py-28 lg:py-32">
      <div className="mx-auto w-full max-w-[1280px] px-5 md:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <span className="inline-flex items-center gap-2 font-mono text-[11.5px] font-medium uppercase tracking-[0.18em] text-muted">
              <span
                className="h-1.5 w-1.5 rounded-full bg-brand"
                aria-hidden="true"
              />
              Prefer to talk?
            </span>
            <h2 className="mt-4 text-[34px] sm:text-[44px]">
              Book a 30-minute call.
            </h2>
            <p className="mt-4 text-[17px] text-muted">
              Choose a preferred time. A senior solutions architect will confirm
              availability with you by email.
            </p>
            <ul className="mt-6 flex flex-col gap-3">
              {[
                "Understand your goals and constraints",
                "Get honest advice on approach and cost",
                "Receive a written recommendation in 3 days",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-3 font-semibold"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-5 w-5 text-brand"
                    aria-hidden="true"
                  >
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <BookingWidget />
        </div>
      </div>
    </section>
  );
}
