
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Java Spring Boot Developer in India | Naveen Tanwar",
  description:
    "Hire an independent Java Spring Boot developer in India. Naveen Tanwar builds Java backend applications, REST APIs, database-driven systems and full stack web applications.",
  keywords: [
    "Java Spring Boot Developer",
    "Java Developer in India",
    "Freelance Java Developer",
    "Spring Boot Developer India",
    "Java Backend Developer",
    "Spring Boot REST API Developer",
    "Java Full Stack Developer",
    "Microservices Developer",
    "Backend Development Services",
    "Naveen Tanwar",
  ],
  alternates: {
    canonical:
      "https://naveen34.vercel.app/java-spring-boot-developer",
  },
  openGraph: {
    title: "Java Spring Boot Developer | Naveen Tanwar",
    description:
      "Java backend and full stack development using Java, Spring Boot, REST APIs, databases and modern frontend technologies.",
    url: "https://naveen34.vercel.app/java-spring-boot-developer",
    type: "website",
  },
};

const services = [
  {
    number: "01",
    title: "Java Backend Development",
    description:
      "Backend applications using Java and Spring Boot, with structured code, business logic and maintainable application architecture.",
    tags: ["Java", "Spring Boot", "Backend"],
  },
  {
    number: "02",
    title: "REST API Development",
    description:
      "RESTful APIs for web applications, including request validation, DTOs, database operations and structured API responses.",
    tags: ["REST APIs", "Spring MVC", "Validation"],
  },
  {
    number: "03",
    title: "Database Integration",
    description:
      "Database-driven applications with data persistence, entity relationships and integration with relational databases.",
    tags: ["MySQL", "PostgreSQL", "Spring Data JPA"],
  },
  {
    number: "04",
    title: "Full Stack Development",
    description:
      "Frontend and backend development connecting modern React or Next.js interfaces with Java and Spring Boot services.",
    tags: ["React.js", "Next.js", "Java"],
  },
  {
    number: "05",
    title: "Authentication & Security",
    description:
      "Application security features using Spring Security, role-based access control and secure password handling.",
    tags: ["Spring Security", "RBAC", "BCrypt"],
  },
  {
    number: "06",
    title: "Microservices-Based Applications",
    description:
      "Development of service-oriented application architectures using Spring Boot and relevant distributed-system technologies.",
    tags: ["Spring Boot", "Microservices", "Docker"],
  },
];

const technologies = [
  "Java",
  "Spring Boot",
  "Spring MVC",
  "Spring Security",
  "Spring Data JPA",
  "Hibernate",
  "REST APIs",
  "Microservices",
  "Apache Kafka",
  "MySQL",
  "PostgreSQL",
  "React.js",
  "Next.js",
  "TypeScript",
  "Docker",
  "AWS",
  "Git",
  "Maven",
];

const process = [
  {
    number: "01",
    title: "Understand Requirements",
    description:
      "We discuss your application idea, business requirements, expected features and technical scope.",
  },
  {
    number: "02",
    title: "Plan the Architecture",
    description:
      "I plan the application structure, API requirements, database design and suitable technologies.",
  },
  {
    number: "03",
    title: "Development",
    description:
      "I develop the agreed functionality with Java, Spring Boot, database integration and frontend technologies where required.",
  },
  {
    number: "04",
    title: "Testing & Delivery",
    description:
      "I verify the agreed functionality, address refinements and prepare the project for delivery.",
  },
];

const faqs = [
  {
    question: "Do you work as a freelance Java developer?",
    answer:
      "Yes. I work independently as a Java Full Stack Developer. You can communicate directly with me about your requirements and project.",
  },
  {
    question: "Can you develop a backend using Java and Spring Boot?",
    answer:
      "Yes. I can work on Java and Spring Boot backend applications, REST APIs, business logic, database integration and other agreed backend requirements.",
  },
  {
    question: "Can you integrate MySQL or PostgreSQL?",
    answer:
      "Yes. I work with relational databases such as MySQL and PostgreSQL and can integrate them with Java applications using Spring Data JPA and Hibernate.",
  },
  {
    question: "Can you build a complete full stack application?",
    answer:
      "I work with Java and Spring Boot on the backend and React.js or Next.js on the frontend. The final scope and integrations can be discussed before development.",
  },
  {
    question: "Do you work with international clients?",
    answer:
      "Yes. I am open to discussing suitable freelance development projects with clients in India and internationally.",
  },
  {
    question: "How can I discuss my project?",
    answer:
      "You can contact me through WhatsApp or the contact page on my portfolio. Share your requirements and we can discuss the scope, timeline and pricing.",
  },
];

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Java and Spring Boot Development",
  serviceType: [
    "Java Backend Development",
    "Spring Boot Application Development",
    "REST API Development",
    "Full Stack Web Development",
  ],
  description:
    "Independent freelance Java and Spring Boot development services, including backend applications, REST APIs, database integration and full stack web applications.",
  provider: {
    "@type": "Person",
    name: "Naveen Tanwar",
    url: "https://naveen34.vercel.app",
    jobTitle: "Java Full Stack Developer",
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
  url: "https://naveen34.vercel.app/java-spring-boot-developer",
};

const whatsappLink =
  "https://wa.me/919518657342?text=Hi%20Naveen%2C%20I%20want%20to%20discuss%20a%20Java%20Spring%20Boot%20development%20project.";

export default function JavaSpringBootDeveloperPage() {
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
              Independent Java Full Stack Developer · India & Worldwide
            </p>

            <h1
              className="fade-up text-5xl font-semibold leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl"
              style={{ "--d": "100ms" } as React.CSSProperties}
            >
              Java Spring Boot
              <span className="block text-accent">
                Developer in India.
              </span>
            </h1>

            <p
              className="fade-up mt-8 max-w-2xl text-base leading-8 text-muted sm:text-lg"
              style={{ "--d": "200ms" } as React.CSSProperties}
            >
              I&apos;m Naveen Tanwar, an independent Java Full Stack Developer.
              I build backend applications, REST APIs and database-driven
              web solutions using Java, Spring Boot and modern frontend
              technologies. Work directly with me to turn your application
              requirements into practical software solutions.
            </p>

            <div
              className="fade-up mt-10 flex flex-wrap gap-4"
              style={{ "--d": "300ms" } as React.CSSProperties}
            >
              <a
                href={whatsappLink}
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
                Explore My Projects
              </Link>
            </div>

            <div className="mt-14 flex flex-wrap gap-x-8 gap-y-3 border-t border-border pt-7 text-sm text-muted">
              <span>✓ Java & Spring Boot</span>
              <span>✓ Backend & REST APIs</span>
              <span>✓ Independent Freelancer</span>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section
        id="services"
        className="container-width section-spacing"
      >
        <div className="max-w-2xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-accent">
            Java Development Services
          </p>

          <h2 className="text-3xl font-semibold tracking-tight sm:text-5xl">
            Backend solutions built for real requirements.
          </h2>

          <p className="mt-6 leading-8 text-muted">
            From backend APIs to complete web applications, I work on
            software development requirements using Java, Spring Boot
            and modern web technologies.
          </p>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <article
              key={service.number}
              className="group rounded-2xl border border-border bg-surface/50 p-7 transition duration-300 hover:-translate-y-1 hover:border-accent/60 hover:shadow-xl hover:shadow-accent/5"
            >
              <span className="text-sm font-semibold tracking-widest text-accent">
                {service.number}
              </span>

              <h3 className="mt-7 text-xl font-semibold tracking-tight transition-colors group-hover:text-accent">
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
                  Practical development.
                </span>
              </h2>

              <p className="mt-6 leading-8 text-muted">
                When you work with me, you communicate directly with the
                developer working on your project. We discuss the technical
                requirements, agree on the scope and focus on building
                a solution that fits your needs.
              </p>
            </div>

            <div className="space-y-6">
              {[
                {
                  title: "Direct communication",
                  text: "Discuss your requirements and feedback directly with me.",
                },
                {
                  title: "Structured backend development",
                  text: "Organized application layers, business logic and API development.",
                },
                {
                  title: "Database integration",
                  text: "Work with relational databases and application persistence.",
                },
                {
                  title: "Clear project scope",
                  text: "Discuss features, deliverables, estimated timelines and pricing before starting.",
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
            Technology Stack
          </p>

          <h2 className="text-3xl font-semibold tracking-tight sm:text-5xl">
            Technologies I work with.
          </h2>

          <p className="mt-5 leading-8 text-muted">
            I use technologies according to the needs, architecture and
            complexity of each application.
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

      {/* Projects CTA */}
      <section className="border-y border-border bg-surface/30">
        <div className="container-width section-spacing">
          <div className="grid gap-10 md:grid-cols-2 md:items-center">
            <div>
              <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-accent">
                Development Experience
              </p>

              <h2 className="text-3xl font-semibold tracking-tight sm:text-5xl">
                Explore my development projects.
              </h2>

              <p className="mt-6 leading-8 text-muted">
                Explore my portfolio to see projects involving Java,
                Spring Boot, REST APIs, database integration and
                full stack web development. Each project highlights
                different development concepts and technologies.
              </p>

              <Link
                href="/projects"
                className="mt-8 inline-flex rounded-full bg-accent px-7 py-4 text-sm font-semibold text-background transition hover:-translate-y-1 hover:opacity-90"
              >
                View All Projects ↗
              </Link>
            </div>

            <div className="rounded-2xl border border-border bg-surface p-7 sm:p-9">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent">
                Development Focus
              </p>

              <div className="mt-7 space-y-5">
                {[
                  "Java application development",
                  "Spring Boot REST APIs",
                  "Database-driven applications",
                  "Authentication and authorization",
                  "Frontend and backend integration",
                ].map((item, index) => (
                  <div key={item} className="flex items-center gap-4">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-accent/40 text-xs text-accent">
                      0{index + 1}
                    </span>
                    <span className="text-sm font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="container-width section-spacing">
        <div className="max-w-2xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-accent">
            My Working Process
          </p>

          <h2 className="text-3xl font-semibold tracking-tight sm:text-5xl">
            From requirements to delivery.
          </h2>
        </div>

        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {process.map((item) => (
            <article
              key={item.number}
              className="border-t border-border pt-6"
            >
              <span className="text-sm font-semibold text-accent">
                {item.number}
              </span>

              <h3 className="mt-5 text-xl font-semibold">
                {item.title}
              </h3>

              <p className="mt-3 text-sm leading-7 text-muted">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="border-y border-border bg-surface/30">
        <div className="container-width section-spacing">
          <div className="max-w-2xl">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-accent">
              Frequently Asked Questions
            </p>

            <h2 className="text-3xl font-semibold tracking-tight sm:text-5xl">
              Java development questions.
            </h2>
          </div>

          <div className="mt-10 max-w-3xl divide-y divide-border border-y border-border">
            {faqs.map((item) => (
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
        </div>
      </section>

      {/* Final CTA */}
      <section className="container-width py-24">
        <div className="relative overflow-hidden rounded-3xl border border-accent/30 bg-surface p-8 sm:p-14">
          <div
            aria-hidden="true"
            className="ambient-orb right-0 top-0 h-64 w-64"
          />

          <div className="relative max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
              Have a Java Project in Mind?
            </p>

            <h2 className="mt-5 text-3xl font-semibold tracking-tight sm:text-5xl">
              Let&apos;s build your next application.
            </h2>

            <p className="mt-5 max-w-xl leading-8 text-muted">
              Tell me about your application, backend requirements or
              development idea. Let&apos;s discuss the scope and how
              I can help you build it.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-accent px-7 py-4 text-sm font-semibold text-background transition hover:-translate-y-1 hover:opacity-90"
              >
                Discuss Your Project ↗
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
