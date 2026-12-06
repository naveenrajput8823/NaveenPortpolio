
import TiltCard from "@/components/ui/TiltCard";

const reasons = [
  {
    t: "Direct Communication",
    d: "Work directly with me throughout the project. Get clear updates, honest feedback and quick communication without unnecessary hand-offs.",
  },
  {
    t: "Clean & Scalable Code",
    d: "Well-structured, maintainable code using modern development practices, built to support future improvements and business growth.",
  },
  {
    t: "Quality-Focused Delivery",
    d: "Careful planning, responsive interfaces, practical testing and attention to detail at every stage of development.",
  },
  {
    t: "Full Stack Ownership",
    d: "From frontend interfaces and backend APIs to database integration, I handle the complete development process.",
  },
];

export default function WhyMe() {
  return (
    <section id="why" className="border-t border-border">
      <div className="container-width section-spacing">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-accent">
              Why Work With Me
            </p>

            <h2 className="text-4xl font-semibold tracking-tight sm:text-5xl">
              Technology built with care. Partnerships built on trust.
            </h2>

            <p className="mt-6 leading-8 text-muted">
              I believe great development is more than writing code. It is
              about understanding your goals, choosing the right technology
              and delivering a reliable solution with clear communication
              from start to finish.
            </p>
          </div>

          <div className="stagger grid gap-5 sm:grid-cols-2">
            {reasons.map((r) => (
              <TiltCard
                key={r.t}
                max={5}
                className="rounded-2xl border border-border bg-surface p-6 transition-colors duration-300 hover:border-accent"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent text-background">
                  <svg
                    viewBox="0 0 24 24"
                    className="h-5 w-5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="m5 12 5 5 9-10" />
                  </svg>
                </span>

                <h3 className="mt-4 text-lg font-semibold">{r.t}</h3>

                <p className="mt-2 text-sm leading-7 text-muted">{r.d}</p>
              </TiltCard>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
