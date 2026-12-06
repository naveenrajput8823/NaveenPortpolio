
import Image from "next/image";

const certificates = [
  {
    title: "45 Days Summer Internship - Full Stack Web Development",
    issuer: "Upflairs Pvt. Ltd.",
    category: "Internship",
    image: "https://naveentanwar.vercel.app/images/certificates/Full_stack.jpg",
    verify:
      "https://www.linkedin.com/feed/update/urn:li:activity:7375730639159042048/",
  },
  {
    title: "Summer Training - Advanced Java Technologies",
    issuer: "SkillOceans & MITRC College, Alwar",
    category: "Java Development",
    image: "https://naveentanwar.vercel.app/images/certificates/JavaAdv.jpg",
    verify:
      "https://www.linkedin.com/feed/update/urn:li:activity:7375751402758909952/",
  },
  {
    title: "SQL and Relational Databases 101",
    issuer: "IBM Skills Network (Cognitive Class)",
    category: "Database",
    image: null,
    verify:
      "https://courses.cognitiveclass.ai/certificates/91ca68fdba4e4f4db73e397d4cf8290e",
  },
  {
    title: "Career Essentials in Generative AI",
    issuer: "Microsoft & LinkedIn",
    category: "Artificial Intelligence",
    image: "https://naveentanwar.vercel.app/images/certificates/generative-ai.jpg",
    verify:
      "https://media.licdn.com/dms/image/v2/D5622AQH4f9hY2BewXw/feedshare-shrink_480/B56Z_CXBOuHYAo-/0/1785672242347?e=1789603200&t=lDj31dB-jC7jOSBHThsdAp4U0VslSs92ZOyVUH340_M&v=beta",
  },
  {
    title: "TCS iON Career Edge - Young Professional",
    issuer: "TCS iON",
    category: "Professional Development",
    image: "https://naveentanwar.vercel.app/images/certificates/tcs-young.jpg",
    verify:
      "https://www.linkedin.com/feed/update/urn:li:activity:7375400409487781888/",
  },
  {
    title: "Python for Beginners",
    issuer: "Simplilearn SkillUp",
    category: "Programming",
    image: "https://naveentanwar.vercel.app/images/certificates/python.png",
    verify: "https://simpli-web.app.link/e/NJqE0q4J0Yb",
  },
  {
    title: "Python Course: Mastering Essentials",
    issuer: "Scaler Topics",
    category: "Python",
    image: "https://naveentanwar.vercel.app/images/certificates/python-master.png",
    verify: "https://moonshot.scaler.com/s/li/iM-jhN40e0",
  },
  {
    title: "JavaScript for Beginners",
    issuer: "Simplilearn SkillUp",
    category: "Web Development",
    image: "https://naveentanwar.vercel.app/images/certificates/javascript.png",
    verify: "https://simpli-web.app.link/e/S7McPewsU3b",
  },
  {
    title: "Master Computer Networking",
    issuer: "Scaler Topics",
    category: "Networking",
    image: "https://naveentanwar.vercel.app/images/certificates/networking.png",
    verify: "https://moonshot.scaler.com/s/li/54nU2kzOXI",
  },
  {
    title: "Interview & Job Readiness",
    issuer: "TCS iON",
    category: "Career Development",
    image: "https://naveentanwar.vercel.app/images/certificates/tcs-interview.jpg",
    verify:
      "https://www.linkedin.com/feed/update/urn:li:activity:7375398636756586496/",
  },
];

export default function Certifications() {
  return (
    <section
      id="certifications"
      className="relative overflow-hidden border-t border-border bg-surface px-6 py-24 text-foreground sm:px-10 lg:px-16"
    >
      {/* Background effects */}
      <div className="pointer-events-none absolute -left-32 top-20 h-80 w-80 rounded-full bg-accent/10 blur-[120px]" />
      <div className="pointer-events-none absolute -right-32 bottom-20 h-80 w-80 rounded-full bg-accent/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl">
        {/* Section Heading */}
        <div className="mb-16 text-center">
          <span className="text-sm font-semibold uppercase tracking-[0.3em] text-accent">
            My Achievements
          </span>

          <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
            Certifications &{" "}
            <span className="text-accent">Achievements</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-muted sm:text-base">
            A collection of professional certifications, technical training,
            and learning achievements reflecting my commitment to continuous
            growth in software development and emerging technologies.
          </p>

          {/* Certification Stats */}
          <div className="mt-9 inline-flex items-center gap-3 rounded-full border border-accent/20 bg-accent/10 px-5 py-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-accent/15 text-accent">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                className="h-4 w-4"
                aria-hidden="true"
              >
                <path d="M12 3l2.5 2 3.2-.2.8 3.1 2.5 2.1-1.3 2.9.7 3.1-3 1.2-1.7 2.7-3.2-.9-3.2.9-1.7-2.7-3-1.2.7-3.1-1.3-2.9 2.5-2.1.8-3.1 3.2.2L12 3z" />
                <path d="m9 12 2 2 4-4" />
              </svg>
            </span>

            <span className="text-sm font-semibold text-accent">
              {certificates.length} Certifications Completed
            </span>
          </div>
        </div>

        {/* Certificate Cards */}
        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {certificates.map((certificate, index) => (
            <article
              key={certificate.title}
              className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-background transition-all duration-300 hover:-translate-y-2 hover:border-accent hover:shadow-xl hover:shadow-black/5"
            >
              {/* Certificate Preview */}
              <div className="relative flex h-52 shrink-0 items-center justify-center overflow-hidden bg-surface p-4">
                {certificate.image ? (
                  <Image
                    src={certificate.image}
                    alt={`${certificate.title} certificate`}
                    width={800}
                    height={520}
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="h-full w-full object-contain"
                    loading="lazy"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center rounded-lg border border-dashed border-accent/30 bg-accent/5">
                    <span className="text-4xl font-bold tracking-wider text-accent">
                      IBM
                    </span>
                    <span className="mt-3 text-xs text-muted">
                      Digital Credential
                    </span>
                  </div>
                )}

                <span className="absolute left-5 top-5 max-w-[80%] truncate rounded-full border border-accent/30 bg-background/90 px-3 py-1.5 text-xs font-medium text-accent backdrop-blur-md">
                  {certificate.category}
                </span>

                <span className="absolute bottom-5 right-5 flex h-8 w-8 items-center justify-center rounded-full border border-border bg-background/90 text-xs font-semibold text-accent">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>

              {/* Certificate Information */}
              <div className="flex flex-1 flex-col p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-accent">
                  {certificate.issuer}
                </p>

                <h3 className="mt-3 min-h-[76px] text-lg font-semibold leading-7 text-foreground transition-colors duration-300 group-hover:text-accent">
                  {certificate.title}
                </h3>

                <div className="mt-auto flex items-center justify-between border-t border-border pt-5">
                  <span className="text-xs text-muted">
                    Credential {String(index + 1).padStart(2, "0")}
                  </span>

                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-500">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    Completed
                  </span>
                </div>

                {/* Certificate Actions */}
                <div className="mt-5 flex gap-3">
                  {certificate.image && (
                    <a
                      href={certificate.image}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${certificate.title} certificate`}
                      className="flex-1 rounded-lg border border-border px-3 py-3 text-center text-xs font-semibold text-foreground transition-all duration-300 hover:border-accent hover:bg-accent/5"
                    >
                      View Certificate
                    </a>
                  )}

                  <a
                    href={certificate.verify}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Verify ${certificate.title} credential`}
                    className="flex-1 rounded-lg bg-accent px-3 py-3 text-center text-xs font-semibold text-background transition-all duration-300 hover:opacity-90"
                  >
                    Verify Credential ↗
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
