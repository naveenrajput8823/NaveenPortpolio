
import Link from "next/link";

const currentYear = new Date().getFullYear();

const CONTACT_EMAIL = "tanwarnaveen522@gmail.com";
const WHATSAPP_URL = "https://wa.me/919518657342";

const quickLinks = [
  { name: "Home", href: "/#home" },
  { name: "About", href: "/#about" },
  { name: "Skills", href: "/#skills" },
  { name: "Experience", href: "/#experience" },
  { name: "Projects", href: "/#projects" },
  { name: "Services", href: "/#services" },
  { name: "Certifications", href: "/#certifications" },
  { name: "Contact", href: "/#contact" },
];

const developmentLinks = [
  {
    name: "Website Development",
    href: "/website-development",
  },
  {
    name: "Java Spring Boot Developer",
    href: "/java-spring-boot-developer",
  },
];

const socialLinks = [
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/naveen-tanwar-422325251/",
  },
  {
    name: "GitHub",
    href: "https://github.com/naveenrajput8823",
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/_naveen_tanwar__/",
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-border bg-surface px-6 pb-8 pt-16 text-foreground sm:px-10 lg:px-16">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 border-b border-border pb-12 md:grid-cols-4">
          {/* Brand */}
          <div>
            <Link
              href="/#home"
              className="text-2xl font-bold tracking-tight text-foreground transition hover:text-accent"
            >
              Naveen<span className="text-accent">.</span>
            </Link>

            <p className="mt-5 max-w-sm text-sm leading-7 text-muted">
              I&apos;m an independent Java Full Stack Developer specializing
              in modern websites, web applications and scalable backend
              solutions for clients in India and worldwide.
            </p>

            <p className="mt-6 text-sm font-medium text-accent">
              Open to Opportunities
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground">
              Quick Links
            </h3>

            <div className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4">
              {quickLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-sm text-muted transition hover:translate-x-1 hover:text-accent"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Development Services */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground">
              Development
            </h3>

            <div className="mt-6 space-y-4">
              {developmentLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="block text-sm text-muted transition hover:translate-x-1 hover:text-accent"
                >
                  {link.name}
                </Link>
              ))}
            </div>

            <p className="mt-6 text-sm leading-7 text-muted">
              Professional web solutions and Java backend development.
            </p>
          </div>

          {/* Contact & Social */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground">
              Contact & Social
            </h3>

            <div className="mt-6 space-y-4 text-sm">
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="block break-all text-muted transition hover:text-accent"
              >
                {CONTACT_EMAIL}
              </a>

              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Contact Naveen Tanwar on WhatsApp"
                className="block text-muted transition hover:text-accent"
              >
                WhatsApp: +91 9518657342 ↗
              </a>
            </div>

            <p className="mt-6 text-sm leading-7 text-muted">
              Need a professional website or custom web application?
              Let&apos;s connect and discuss your next project.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit Naveen Tanwar on ${social.name}`}
                  className="rounded-lg border border-border bg-background px-4 py-3 text-sm text-muted transition hover:border-accent hover:text-accent"
                >
                  {social.name} ↗
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col items-center justify-between gap-5 pt-8 text-center sm:flex-row sm:text-left">
          <p className="text-sm text-muted">
            © {currentYear} Naveen Tanwar. All rights reserved.
          </p>

          <Link
            href="/#home"
            className="group inline-flex items-center gap-2 text-sm text-muted transition hover:text-accent"
          >
            Back to Top
            <span className="transition-transform group-hover:-translate-y-1">
              ↑
            </span>
          </Link>

          <p className="text-xs text-muted">
            Designed & Built with Next.js
          </p>
        </div>
      </div>
    </footer>
  );
}
