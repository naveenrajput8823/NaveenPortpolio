
const faqs = [
  {
    q: "What types of projects do you work on?",
    a: "I develop business websites, portfolio websites, e-commerce platforms, full stack web applications, admin dashboards and REST APIs using Java, Spring Boot, React, Next.js and modern database technologies.",
  },
  {
    q: "How long does it take to complete a project?",
    a: "Project timelines depend on the features and complexity. A standard business website may take a few weeks, while a full stack application can require more time. I share a realistic timeline after understanding your requirements.",
  },
  {
    q: "What technologies do you use?",
    a: "My primary technologies include Java, Spring Boot, Microservices, React.js, Next.js, TypeScript, MySQL and PostgreSQL. I also work with Docker, AWS and AI integration depending on project requirements.",
  },
  {
    q: "How much does a website or application cost?",
    a: "Pricing depends on project scope, features, integrations and technical requirements. Share your requirements and I will provide a clear estimate with the proposed timeline before development starts.",
  },
  {
    q: "How will we communicate during development?",
    a: "You will work directly with me through your preferred channel, such as WhatsApp, email or video calls. I provide regular progress updates and can share development progress through GitHub.",
  },
  {
    q: "Do you provide support after project delivery?",
    a: "Yes. I assist with deployment and provide post-launch support for agreed fixes and improvements. Any additional features or extended maintenance can be discussed separately.",
  },
  {
    q: "Can you work with clients outside India?",
    a: "Yes. I am open to working with clients in India and worldwide. We can coordinate project discussions and updates remotely through email, WhatsApp and online meetings.",
  },
  {
    q: "How can I start a project with you?",
    a: "Send your project details through the contact form or WhatsApp. I will review your requirements, discuss the scope and share an estimated budget and timeline, usually within 24 hours.",
  },
];

const schema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: f.a,
    },
  })),
};

export default function FAQ() {
  return (
    <section id="faq" className="border-t border-border">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <div className="container-width section-spacing">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-accent">
              FAQ
            </p>

            <h2 className="text-4xl font-semibold tracking-tight sm:text-5xl">
              Frequently asked questions.
            </h2>

            <p className="mt-6 max-w-md leading-8 text-muted">
              Have questions about working together? Find answers about my
              development services, project timelines, pricing and support.
            </p>
          </div>

          <div className="divide-y divide-border border-y border-border">
            {faqs.map((f) => (
              <details key={f.q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg font-medium [&::-webkit-details-marker]:hidden">
                  {f.q}

                  <span className="shrink-0 text-2xl text-accent transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>

                <p className="mt-3 max-w-2xl leading-8 text-muted">
                  {f.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
