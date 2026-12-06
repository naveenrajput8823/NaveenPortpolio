
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Freelance Website Developer in India | Naveen Tanwar",
  description:
    "Looking for a freelance website developer? I build responsive business websites, portfolio websites, e-commerce platforms and custom web applications using Next.js, React and modern technologies.",
  keywords: [
    "Freelance Website Developer",
    "Website Developer in India",
    "Freelance Web Developer India",
    "Business Website Development",
    "E-commerce Website Development",
    "Next.js Developer",
    "React Developer",
    "Naveen Tanwar",
  ],
  alternates: {
    canonical: "https://naveen34.vercel.app/website-development",
  },
  openGraph: {
    title: "Freelance Website Development | Naveen Tanwar",
    description:
      "Modern, responsive and custom website development for businesses, professionals and individuals.",
    url: "https://naveen34.vercel.app/website-development",
    type: "website",
  },
};

const services = [
  {
    number: "01",
    title: "Business Websites",
    description:
      "Professional websites that introduce your business, communicate your services and help potential customers connect with you.",
    tags: ["Business Website", "Responsive Design", "SEO"],
  },
  {
    number: "02",
    title: "Portfolio Websites",
    description:
      "Personal and professional portfolio websites to showcase your skills, work, achievements and professional identity.",
    tags: ["Personal Portfolio", "Professional Profile", "Next.js"],
  },
  {
    number: "03",
    title: "E-Commerce Websites",
    description:
      "Modern online shopping experiences with product displays, responsive interfaces and backend integration based on your requirements.",
    tags: ["Online Store", "Product Catalog", "Backend Integration"],
  },
  {
    number: "04",
    title: "Custom Web Applications",
    description:
      "Custom frontend and backend applications designed around your business workflows, features and technical requirements.",
    tags: ["React", "Java", "Spring Boot", "REST APIs"],
  },
];

const process = [
  {
    number: "01",
    title: "Understand Your Idea",
    description:
      "We discuss your requirements, goals, expected features and project scope directly.",
  },
  {
    number: "02",
    title: "Plan & Design",
    description:
      "I plan the website structure, user experience and visual direction according to your needs.",
  },
  {
    number: "03",
    title: "Development",
    description:
      "I build your website with responsive layouts, suitable technologies and the agreed functionality.",
  },
  {
    number: "04",
    title: "Testing & Delivery",
    description:
      "I test the completed work, make agreed refinements and help you with the delivery process.",
  },
];

const technologies = [
  "HTML",
  "CSS",
  "JavaScript",
  "TypeScript",
  "React.js",
  "Next.js",
  "Tailwind CSS",
  "Java",
  "Spring Boot",
  "MySQL",
  "PostgreSQL",
  "REST APIs",
];

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Freelance Website Development",
  serviceType: "Website Design and Development",
  description:
    "Independent freelance website development for business websites, portfolios, e-commerce websites and custom web applications.",
  provider: {
    "@type": "Person",
    name: "Naveen Tanwar",
    url: "https://naveen34.vercel.app",
  },
  areaServed: [
    {
      "@type": "Country",
      name: "India",
    },
    {
      "@type": "Place",
      name: "Worldwide",
    },
  ],
  url: "https://naveen34.vercel.app/website-development",
};

export default function WebsiteDevelopmentPage() {
  return (
    <main className="flex-1">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(serviceSchema),
        }}
      />

      {/* Hero */}
      <section className="relative isolate overflow-hidden border-b border-border">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 grid-bg opacity-40"
        />
        <div
          aria-hidden="true"
          className="ambient-orb right-[-100px] top-20 h-72 w-72"
        />

        <div className="container-width section-spacing">
          <div className="max-w-4xl">
            <p className="fade-up mb-6 text-sm font-semibold uppercase tracking-[0.22em] text-accent">
              Independent Freelance Developer · India & Worldwide
            </p>

            <h1
              className="fade-up text-5xl font-semibold leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl"
              style={{ "--d": "100ms" } as React.CSSProperties}
            >
              Website Development
              <span className="block text-accent">
                Built Around Your Ideas.
              </span>
            </h1>

            <p
              className="fade-up mt-8 max-w-2xl text-base leading-8 text-muted sm:text-lg"
              style={{ "--d": "200ms" } as React.CSSProperties}
            >
              I&apos;m Naveen Tanwar, an independent freelance web developer.
              I build modern, responsive and functional websites for businesses,
              professionals and individuals — with direct communication from
              planning to delivery.
            </p>

            <div
              className="fade-up mt-10 flex flex-wrap gap-4"
              style={{ "--d": "300ms" } as React.CSSProperties}
            >
              <a
                href="https://wa.me/919518657342?text=Hi%20Naveen%2C%20I%20want%20to%20discuss%20a%20website%20development%20project."
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-accent px-7 py-4 text-sm font-semibold text-background transition hover:-translate-y-1 hover:opacity-90"
              >
                Discuss Your Project ↗
              </a>

              <Link
                href="/projects"
                className="rounded-full border border-border px-7 py-4 text-sm font-semibold transition hover:border-accent hover:text-accent"
              >
                Explore My Work
              </Link>
            </div>

            <div className="mt-14 flex flex-wrap gap-x-8 gap-y-3 border-t border-border pt-7 text-sm text-muted">
              <span>✓ Direct communication</span>
              <span>✓ Responsive development</span>
              <span>✓ Individual freelancer</span>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="container-width section-spacing">
        <div className="max-w-2xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-accent">
            What I Can Build
          </p>
          <h2 className="text-3xl font-semibold tracking-tight sm:text-5xl">
            Digital solutions for your next idea.
          </h2>
          <p className="mt-6 leading-8 text-muted">
            Whether you need a website for your business or a custom web
            application, I can help you turn your requirements into a
            functional digital product.
          </p>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2">
          {services.map((service) => (
            <article
              key={service.number}
              className="group rounded-2xl border border-border bg-surface/50 p-7 transition duration-300 hover:-translate-y-1 hover:border-accent/60 hover:shadow-xl hover:shadow-accent/5 sm:p-9"
            >
              <span className="text-sm font-semibold tracking-widest text-accent">
                {service.number}
              </span>

              <h3 className="mt-7 text-2xl font-semibold tracking-tight transition-colors group-hover:text-accent">
                {service.title}
              </h3>

              <p className="mt-4 text-sm leading-7 text-muted">
                {service.description}
              </p>

              <div className="mt-7 flex flex-wrap gap-2">
                {service.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-border px-3 py-2 text-xs text-muted"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Why Work With Me */}
      <section className="section-glow border-y border-border bg-surface/30">
        <div className="container-width section-spacing">
          <div className="grid gap-12 md:grid-cols-2 md:items-center">
            <div>
              <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-accent">
                Work Directly With Me
              </p>

              <h2 className="text-3xl font-semibold tracking-tight sm:text-5xl">
                One developer.
                <span className="block text-accent">
                  Direct communication.
                </span>
              </h2>

              <p className="mt-6 leading-8 text-muted">
                When you work with me, you communicate directly with the
                developer working on your project. No agency layers or
                unnecessary communication gaps.
              </p>
            </div>

            <div className="space-y-6">
              {[
                {
                  title: "Direct project communication",
                  text: "Discuss your requirements and feedback directly with me.",
                },
                {
                  title: "Solutions based on your needs",
                  text: "The technology and features are selected according to your project scope.",
                },
                {
                  title: "Clear project scope",
                  text: "Discuss deliverables, estimated timelines and pricing before development begins.",
                },
                {
                  title: "Responsive user experience",
                  text: "Websites designed to work across mobile, tablet and desktop screens.",
                },
              ].map((item, index) => (
                <div key={item.title} className="flex gap-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-accent/40 text-sm text-accent">
                    0{index + 1}
                  </span>
                  <div>
                    <h3 className="font-semibold">{item.title}</h3>
                    <p className="mt-2 text-sm leading-7 text-muted">
                      {item.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Technologies */}
      <section className="container-width section-spacing">
        <div className="max-w-2xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-accent">
            My Technology Stack
          </p>
          <h2 className="text-3xl font-semibold tracking-tight sm:text-5xl">
            Modern technologies. Practical solutions.
          </h2>
          <p className="mt-5 leading-8 text-muted">
            I select technologies based on the requirements and complexity
            of each project.
          </p>
        </div>

        <div className="mt-10 flex flex-wrap gap-3">
          {technologies.map((technology) => (
            <span
              key={technology}
              className="rounded-full border border-border bg-surface/60 px-5 py-3 text-sm font-medium transition hover:border-accent hover:text-accent"
            >
              {technology}
            </span>
          ))}
        </div>
      </section>

      {/* Process */}
      <section className="border-y border-border bg-surface/30">
        <div className="container-width section-spacing">
          <div className="max-w-2xl">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-accent">
              My Working Process
            </p>
            <h2 className="text-3xl font-semibold tracking-tight sm:text-5xl">
              From your idea to a working website.
            </h2>
          </div>

          <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {process.map((item) => (
              <article key={item.number} className="border-t border-border pt-6">
                <span className="text-sm font-semibold text-accent">
                  {item.number}
                </span>
                <h3 className="mt-5 text-xl font-semibold">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-muted">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="container-width section-spacing">
        <div className="max-w-2xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-accent">
            Frequently Asked Questions
          </p>
          <h2 className="text-3xl font-semibold tracking-tight sm:text-5xl">
            Before we start.
          </h2>
        </div>

        <div className="mt-10 max-w-3xl divide-y divide-border border-y border-border">
          {[
            {
              question: "Do you work independently or through an agency?",
              answer:
                "I work as an independent freelance developer. You communicate directly with me throughout the project.",
            },
            {
              question: "How much does website development cost?",
              answer:
                "Pricing depends on the design, features, integrations and overall project scope. We can discuss your requirements and agree on a quotation before starting.",
            },
            {
              question: "Can you develop a website for my small business?",
              answer:
                "Yes. I can discuss business websites, service websites, portfolios and other suitable web solutions based on your requirements.",
            },
            {
              question: "Do you work with clients outside India?",
              answer:
                "Yes. I am open to discussing suitable freelance projects from India and international clients.",
            },
          ].map((item) => (
            <details key={item.question} className="group py-6">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-5 font-semibold">
                {item.question}
                <span className="text-xl text-accent transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-muted">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="container-width pb-24">
        <div className="relative overflow-hidden rounded-3xl border border-accent/30 bg-surface p-8 sm:p-14">
          <div
            aria-hidden="true"
            className="ambient-orb right-0 top-0 h-64 w-64"
          />

          <div className="relative max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
              Have a Project in Mind?
            </p>

            <h2 className="mt-5 text-3xl font-semibold tracking-tight sm:text-5xl">
              Let&apos;s build something meaningful.
            </h2>

            <p className="mt-5 max-w-xl leading-8 text-muted">
              Tell me about your idea, your goals and what you want to build.
              Let&apos;s discuss whether I can help bring it to life.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href="https://wa.me/919518657342?text=Hi%20Naveen%2C%20I%20want%20to%20discuss%20a%20website%20development%20project."
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-accent px-7 py-4 text-sm font-semibold text-background transition hover:-translate-y-1 hover:opacity-90"
              >
                Start a Conversation ↗
              </a>

              <Link
                href="/contact"
                className="rounded-full border border-border px-7 py-4 text-sm font-semibold transition hover:border-accent hover:text-accent"
              >
                Contact Me
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
