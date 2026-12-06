
const steps = [
  {
    n: "01",
    t: "Requirements & Discovery",
    d: "We discuss your business goals, target audience, project requirements and expectations to define the right solution before development begins.",
  },
  {
    n: "02",
    t: "Project Planning",
    d: "I prepare a clear project roadmap covering features, technology stack, milestones, estimated timeline and budget before moving forward.",
  },
  {
    n: "03",
    t: "Design & Development",
    d: "I build your solution using modern technologies, focusing on responsive design, clean code, performance and regular progress updates.",
  },
  {
    n: "04",
    t: "Testing & Launch",
    d: "I test the completed solution, prepare deployment and launch your project, with post-launch support and future improvements.",
  },
];

export default function Process() {
  return (
    <section id="process" className="border-t border-border bg-surface">
      <div className="container-width section-spacing">
        <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-accent">
          How I Work
        </p>

        <h2 className="max-w-2xl text-4xl font-semibold tracking-tight sm:text-5xl">
          A transparent process,
          <br />
          from idea to launch.
        </h2>

        <div className="stagger relative mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s) => (
            <div
              key={s.n}
              className="rounded-2xl border border-border bg-background p-6 transition duration-300 hover:-translate-y-1 hover:border-accent hover:shadow-lg hover:shadow-black/5"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent-soft text-sm font-semibold text-accent">
                {s.n}
              </span>

              <h3 className="mt-5 text-xl font-semibold">{s.t}</h3>

              <p className="mt-3 text-sm leading-7 text-muted">{s.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
