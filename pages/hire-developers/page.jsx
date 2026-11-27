import DeveloperRequestForm from "@/components/hire-developers/DeveloperRequestForm";

const roles = [
  {
    name: "Blockchain engineer",
    tags: "Solidity · Smart contracts · Web3",
    icon: "⛓",
    featured: true,
  },
  {
    name: "Frontend engineer",
    tags: "React · Next.js · TypeScript",
    icon: "◫",
  },
  {
    name: "Backend engineer",
    tags: "Node.js · Python · APIs",
    icon: "⌘",
  },
  {
    name: "Cloud & DevOps engineer",
    tags: "AWS · Azure · Kubernetes",
    icon: "☁",
  },
  {
    name: "AI & data engineer",
    tags: "LLMs · Data pipelines · ML",
    icon: "✳",
  },
  {
    name: "QA automation engineer",
    tags: "Automation · Testing · CI/CD",
    icon: "✓",
  },
];

const steps = [
  {
    number: "01",
    title: "Tell us what you need",
    body: "Share the role, skills, experience and hours your project calls for.",
  },
  {
    number: "02",
    title: "We find the right match",
    body: "Our team checks its available talent and proposes a developer for your work.",
  },
  {
    number: "03",
    title: "Work together, hourly",
    body: "Your matched developer joins your project. You pay Nuvoryx for the hours agreed.",
  },
];

const faqs = [
  {
    q: "Am I hiring the developer directly?",
    a: "Nuvoryx employs or engages the developer and assigns them to your project. Your company contracts and pays Nuvoryx; the developer remains part of the Nuvoryx team.",
  },
  {
    q: "How does hourly billing work?",
    a: "We agree the hourly rate, expected hours and billing cadence with you before work begins. Rates depend on the role and experience, so we confirm pricing after we understand your requirements.",
  },
  {
    q: "Can I hire for a specific project or a short contract?",
    a: "Yes. Tell us the project, expected duration and weekly hours. We’ll check whether an available developer is a fit and discuss the engagement terms with you.",
  },
  {
    q: "Can I see developer profiles before deciding?",
    a: "After reviewing your requirements, our team can share suitable profiles and arrange an introduction, subject to availability and the agreed process.",
  },
];

function Arrow({ className = "" }) {
  return (
    <svg
      aria-hidden="true"
      className={`h-4 w-4 ${className}`}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 12h14M12 5l7 7-7 7" />
    </svg>
  );
}

export default function HireDevelopersPage({ initialRole = "" }) {
  return (
    <div className="hire-motion">
      <section className="relative overflow-hidden bg-[#101a15] text-white">
        <div className="absolute inset-0 opacity-30 [background-image:linear-gradient(rgba(255,255,255,.06)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.06)_1px,transparent_1px)] [background-size:52px_52px]" />
        <div className="absolute -right-24 top-[-160px] h-[520px] w-[520px] rounded-full bg-brand/20 blur-[100px] animate-float motion-reduce:animate-none" />
        <div className="relative mx-auto grid w-full max-w-[1280px] gap-12 px-5 pb-20 pt-10 md:px-8 md:pb-28 md:pt-14 lg:grid-cols-[1.15fr_.85fr] lg:items-center">
          <div className="nv-stagger motion-reduce:[&>*]:animate-none">
            <nav
              aria-label="Breadcrumb"
              className="flex gap-2 text-sm text-white/55"
            >
              <a className="transition hover:text-white" href="/">
                Home
              </a>
              <span aria-hidden="true">/</span>
              <span className="text-white/85">Hire a developer</span>
            </nav>
            <span className="mt-12 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[.04] px-3.5 py-2 font-mono text-[10px] uppercase tracking-[.18em] text-white/70 md:mt-16">
              <span className="h-2 w-2 rounded-full bg-brand shadow-[0_0_14px_#05cf45]" />
              On-demand engineering talent
            </span>
            <h1 className="mt-6 max-w-[760px] text-[43px] leading-[1.02] tracking-[-.055em] sm:text-[58px] lg:text-[68px]">
              The right developer.{" "}
              <span className="text-brand">On your team.</span>
            </h1>
            <p className="mt-6 max-w-[590px] text-[17px] leading-relaxed text-white/65 md:text-[19px]">
              Need a blockchain specialist or another experienced engineer? Tell
              us what your project needs. We’ll match you with available Nuvoryx
              talent on a flexible, hourly contract.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a
                href="#request"
                className="group inline-flex h-14 items-center justify-center gap-4 rounded-full bg-brand px-6 font-display text-[14px] font-bold text-ink transition hover:shadow-[0_12px_35px_-12px_rgba(5,207,69,.9)]"
              >
                Find your developer{" "}
                <Arrow className="transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="#how-it-works"
                className="inline-flex h-14 items-center justify-center rounded-full border border-white/20 px-6 text-[14px] font-bold text-white/85 transition hover:border-white/50 hover:bg-white/5"
              >
                How it works{" "}
                <span aria-hidden="true" className="ml-2">
                  ↓
                </span>
              </a>
            </div>
            <div className="mt-10 flex flex-wrap gap-x-7 gap-y-3 border-t border-white/10 pt-6 text-[13px] text-white/55">
              <span className="flex items-center gap-2">
                <span className="text-brand">✓</span> Flexible contract terms
              </span>
              <span className="flex items-center gap-2">
                <span className="text-brand">✓</span> Pay Nuvoryx hourly
              </span>
              <span className="flex items-center gap-2">
                <span className="text-brand">✓</span> One person or a team
              </span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[490px] animate-scale-in motion-reduce:animate-none lg:ml-auto">
            <div className="absolute -inset-5 rounded-[36px] border border-brand/15" />
            <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-[#19251e] shadow-[0_30px_100px_-36px_rgba(0,0,0,.8)]">
              <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[.16em] text-white/45">
                    Your talent request
                  </div>
                  <div className="mt-1 text-sm font-bold">
                    A team built around your work
                  </div>
                </div>
                <span className="rounded-full bg-brand/10 px-3 py-1.5 font-mono text-[10px] text-brand">
                  01 — 03
                </span>
              </div>
              <div className="space-y-3 p-5 sm:p-6">
                <div className="rounded-2xl border border-brand/35 bg-brand/[.07] p-4">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] uppercase tracking-[.13em] text-white/45">
                      Role needed
                    </span>
                    <span className="rounded-full bg-brand px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider text-ink">
                      In demand
                    </span>
                  </div>
                  <div className="mt-3 flex items-center gap-3">
                    <div className="grid h-11 w-11 place-items-center rounded-xl bg-brand text-xl text-ink">
                      ⛓
                    </div>
                    <div>
                      <div className="font-display text-[16px] font-bold">
                        Blockchain developer
                      </div>
                      <div className="mt-0.5 text-[12px] text-white/50">
                        Solidity · Smart contracts · Web3
                      </div>
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-2xl border border-white/10 bg-white/[.035] p-4">
                    <div className="font-mono text-[9px] uppercase tracking-[.13em] text-white/40">
                      Engagement
                    </div>
                    <div className="mt-2 text-[13px] font-bold">Contract</div>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-white/[.035] p-4">
                    <div className="font-mono text-[9px] uppercase tracking-[.13em] text-white/40">
                      Billing
                    </div>
                    <div className="mt-2 text-[13px] font-bold">
                      Hourly · agreed upfront
                    </div>
                  </div>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/[.035] p-4">
                  <div className="flex items-center justify-between text-[12px]">
                    <span className="text-white/55">
                      You share your requirements
                    </span>
                    <span className="text-brand">01</span>
                  </div>
                  <div className="my-3 h-px bg-white/10" />
                  <div className="flex items-center justify-between text-[12px]">
                    <span className="text-white/55">
                      Nuvoryx matches available talent
                    </span>
                    <span className="text-brand">02</span>
                  </div>
                  <div className="my-3 h-px bg-white/10" />
                  <div className="flex items-center justify-between text-[12px]">
                    <span className="text-white/55">
                      Your developer starts with you
                    </span>
                    <span className="text-brand">03</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3 border-t border-white/10 px-6 py-4 text-[12px] text-white/45">
                <span className="h-2 w-2 rounded-full bg-brand" /> Nuvoryx
                handles the engagement
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-paper py-20 md:py-28">
        <div className="mx-auto max-w-[1280px] px-5 md:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-[660px]">
              <div className="font-mono text-[11px] uppercase tracking-[.18em] text-muted">
                Specialists for your next milestone
              </div>
              <h2 className="mt-4 text-[34px] leading-[1.08] sm:text-[46px]">
                Add the skill your team is missing.
              </h2>
            </div>
            <p className="max-w-[420px] text-[16px] leading-relaxed text-muted">
              These are examples of roles we can help source. We confirm the
              right fit and availability after learning about your project.
            </p>
          </div>
          <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 nv-stagger motion-reduce:[&>*]:animate-none">
            {roles.map((role, index) => (
              <a
                key={role.name}
                href={`?role=${encodeURIComponent(role.name)}#request`}
                className={`group rounded-[20px] border p-5 transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_45px_-28px_rgba(17,17,17,.35)] ${role.featured ? "border-forest bg-forest text-white" : "border-line bg-white hover:border-ink/20"}`}
              >
                <div className="flex items-start justify-between">
                  <span
                    className={`grid h-11 w-11 place-items-center rounded-[14px] font-display text-[19px] ${role.featured ? "bg-brand text-ink" : "bg-paper text-forest group-hover:bg-brand"}`}
                  >
                    {role.icon}
                  </span>
                  <span
                    className={`font-mono text-[10px] ${role.featured ? "text-white/40" : "text-muted/50"}`}
                  >
                    0{index + 1}
                  </span>
                </div>
                <div className="mt-6 flex items-center justify-between gap-2">
                  <div>
                    <h3 className="font-display text-[17px] font-bold">
                      {role.name}
                    </h3>
                    <p
                      className={`mt-1.5 text-[12px] ${role.featured ? "text-white/55" : "text-muted"}`}
                    >
                      {role.tags}
                    </p>
                  </div>
                  <Arrow
                    className={`h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1 ${role.featured ? "text-brand" : "text-forest"}`}
                  />
                </div>
              </a>
            ))}
          </div>
          <p className="mt-4 text-[12px] text-muted">
            Don’t see the role you need? Describe it in your request and we’ll
            review it.
          </p>
        </div>
      </section>

      <section id="how-it-works" className="bg-white py-20 md:py-28">
        <div className="mx-auto max-w-[1280px] px-5 md:px-8">
          <div className="max-w-[630px]">
            <div className="font-mono text-[11px] uppercase tracking-[.18em] text-muted">
              Simple, direct, transparent
            </div>
            <h2 className="mt-4 text-[34px] leading-[1.08] sm:text-[46px]">
              From “we need a developer” to getting work done.
            </h2>
          </div>
          <div className="mt-12 grid gap-4 md:grid-cols-3 nv-stagger motion-reduce:[&>*]:animate-none">
            {steps.map((step) => (
              <article
                key={step.number}
                className="relative min-h-[230px] overflow-hidden rounded-[22px] border border-line bg-paper p-6 md:p-7"
              >
                <span className="font-mono text-[11px] tracking-[.14em] text-forest">
                  STEP {step.number}
                </span>
                <h3 className="mt-9 font-display text-[22px] font-bold">
                  {step.title}
                </h3>
                <p className="mt-3 max-w-[330px] text-[15px] leading-relaxed text-muted">
                  {step.body}
                </p>
                <span
                  aria-hidden="true"
                  className="absolute -bottom-8 -right-1 font-display text-[110px] font-extrabold leading-none text-ink/[.035]"
                >
                  {step.number.slice(1)}
                </span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#f0f3ef] py-20 md:py-24">
        <div className="mx-auto grid max-w-[1280px] gap-12 px-5 md:px-8 lg:grid-cols-[.8fr_1.2fr] lg:items-start">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[.18em] text-muted">
              A flexible way to grow
            </div>
            <h2 className="mt-4 text-[34px] leading-[1.08] sm:text-[44px]">
              Your project. Your priorities. Our developer.
            </h2>
            <p className="mt-5 max-w-[430px] text-[16px] leading-relaxed text-muted">
              Bring in a specialist for the work you need done, while Nuvoryx
              manages the talent relationship and hourly engagement.
            </p>
            <a
              href="#request"
              className="group mt-7 inline-flex items-center gap-3 rounded-full bg-forest px-5 py-3.5 text-[13px] font-bold text-white transition hover:bg-ink"
            >
              Talk through your requirements{" "}
              <Arrow className="text-brand transition-transform group-hover:translate-x-1" />
            </a>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 nv-stagger motion-reduce:[&>*]:animate-none">
            {[
              [
                "Specialist skills",
                "Get blockchain, product, cloud, data or quality engineering support.",
              ],
              [
                "Hourly engagement",
                "Agree the rate, hours and billing arrangement with Nuvoryx before work starts.",
              ],
              [
                "Team integration",
                "The developer works with your team and follows your project priorities.",
              ],
              [
                "One accountable partner",
                "Your company works with and pays Nuvoryx; we coordinate the developer engagement.",
              ],
            ].map(([title, body], i) => (
              <article
                key={title}
                className="rounded-[20px] border border-white bg-white p-5 sm:p-6"
              >
                <span className="font-mono text-[10px] text-forest">
                  0{i + 1} /
                </span>
                <h3 className="mt-4 font-display text-[17px] font-bold">
                  {title}
                </h3>
                <p className="mt-2 text-[14px] leading-relaxed text-muted">
                  {body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-paper py-20 md:py-28">
        <div className="mx-auto grid max-w-[1280px] gap-12 px-5 md:px-8 lg:grid-cols-[.8fr_1.2fr]">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[.18em] text-muted">
              Good to know
            </div>
            <h2 className="mt-4 text-[34px] leading-[1.08] sm:text-[44px]">
              A few things teams ask.
            </h2>
            <p className="mt-5 max-w-[390px] text-[15px] leading-relaxed text-muted">
              We’ll talk through availability, hourly rates and contract terms
              before any engagement starts.
            </p>
          </div>
          <div className="divide-y divide-line border-y border-line">
            {faqs.map((faq) => (
              <details key={faq.q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-5 font-display text-[17px] font-bold marker:hidden [&::-webkit-details-marker]:hidden">
                  {faq.q}
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-line text-[20px] font-normal text-forest transition group-open:rotate-45 group-open:bg-brand group-open:border-brand">
                    +
                  </span>
                </summary>
                <p className="max-w-[680px] pt-3 pr-10 text-[14.5px] leading-relaxed text-muted">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section
        id="request"
        className="scroll-mt-24 bg-[#101a15] py-20 text-white md:py-28"
      >
        <div className="mx-auto grid max-w-[1280px] gap-12 px-5 md:px-8 lg:grid-cols-[.8fr_1.2fr] lg:items-start">
          <div className="lg:sticky lg:top-28">
            <div className="font-mono text-[11px] uppercase tracking-[.18em] text-brand">
              Start with a conversation
            </div>
            <h2 className="mt-4 text-[36px] leading-[1.06] sm:text-[48px]">
              Tell us who your project needs.
            </h2>
            <p className="mt-5 max-w-[420px] text-[16px] leading-relaxed text-white/60">
              Give us a few details. We’ll review the role and follow up about
              matching talent, availability and hourly terms.
            </p>
            <div className="mt-8 flex items-start gap-3 border-t border-white/15 pt-5 text-[13px] leading-relaxed text-white/55">
              <span className="mt-0.5 text-brand">↗</span>
              <span>
                No public developer directory: we match your request against
                Nuvoryx talent and share suitable profiles with you.
              </span>
            </div>
          </div>
          <DeveloperRequestForm initialRole={initialRole} />
        </div>
      </section>
    </div>
  );
}
