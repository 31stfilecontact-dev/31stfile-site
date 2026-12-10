import { ArrowRight } from "lucide-react";

const STEPS = [
  {
    number: "01",
    title: "Share your details",
    description:
      "Walk us through your entity structure, existing filings, and reporting calendar on a quick intro call or intake checklist.",
  },
  {
    number: "02",
    title: "We track and file",
    description:
      "Our CA-led team prepares schedules, reconciles ledgers against portal statements, and submits returns ahead of statutory due dates.",
  },
  {
    number: "03",
    title: "You stay compliant",
    description:
      "Receive clear monthly status notes, reconciled working papers, and proactive guidance so audits and assessments stay stress-free.",
  },
];

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="w-full bg-white px-6 py-24 text-[#0B1F44] md:px-12 md:py-32"
    >
      <div className="mx-auto w-full max-w-6xl">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0B1F44]/60">
              03 / Process
            </p>
            <h2
              id="how-it-works-heading"
              className="mt-2 font-display text-4xl uppercase leading-[0.95] tracking-tight sm:text-6xl"
            >
              How it works
            </h2>
          </div>

          <a
            href="mailto:Partner@31stfile.com"
            className="inline-flex w-fit items-center gap-2 rounded-full bg-[#0B1F44] px-6 py-3 text-xs font-bold uppercase tracking-[0.08em] text-white transition-colors hover:bg-[#14346E]"
          >
            Book a call
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        <ol className="mt-14 grid gap-6 md:grid-cols-3">
          {STEPS.map((step) => (
            <li
              key={step.number}
              className="flex flex-col justify-between rounded-2xl border border-[#0B1F44]/12 bg-[#EAF2FC]/55 p-7 transition-colors hover:bg-[#EAF2FC]"
            >
              <div>
                <div className="flex items-center justify-between border-b border-[#0B1F44]/12 pb-4">
                  <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#0B1F44]/60">
                    Step
                  </span>
                  <span className="font-extralight text-3xl tabular-nums tracking-tight text-[#0B1F44]">
                    {step.number}
                  </span>
                </div>
                <h3 className="mt-6 text-2xl font-bold tracking-tight text-[#0B1F44]">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#0B1F44]/80 sm:text-[15px]">
                  {step.description}
                </p>
              </div>
              <div
                aria-hidden="true"
                className="mt-8 h-1 w-12 rounded-full bg-[#8CC4FF]"
              />
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
