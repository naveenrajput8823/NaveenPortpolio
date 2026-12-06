
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import ThemeToggle from "@/components/ui/ThemeToggle";

const navLinks = [
  { label: "About", id: "about" },
  { label: "Skills", id: "skills" },
  { label: "Experience", id: "experience" },
  { label: "Projects", id: "projects" },
  { label: "Services", id: "services" },
  { label: "Contact", id: "contact" },
];

const developmentLinks = [
  {
    label: "Website Development",
    href: "/website-development",
    description: "Business websites & web applications",
  },
  {
    label: "Java Spring Boot Developer",
    href: "/java-spring-boot-developer",
    description: "Backend development & REST APIs",
  },
];

export default function Navbar() {
  const pathname = usePathname();

  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const [developmentOpen, setDevelopmentOpen] = useState(false);

  const activeSection = pathname === "/" ? active : "";

  const isDevelopmentPage = developmentLinks.some(
    (link) => pathname === link.href
  );

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );

    if (pathname === "/") {
      navLinks.forEach((link) => {
        const element = document.getElementById(link.id);
        if (element) io.observe(element);
      });
    }

    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, [pathname]);

  useEffect(() => {
    if (!developmentOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setDevelopmentOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [developmentOpen]);

  const closeMenus = () => {
    setOpen(false);
    setDevelopmentOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-50 border-b backdrop-blur-xl transition-colors duration-300 ${
        scrolled
          ? "border-border bg-background/85"
          : "border-transparent bg-background/60"
      }`}
    >
      <nav className="container-width flex h-[72px] items-center justify-between gap-6">
        {/* Logo */}
        <Link
          href="/#home"
          onClick={closeMenus}
          className="text-2xl font-bold tracking-tight"
        >
          Naveen<span className="text-accent">.</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.id}
              href={`/#${link.id}`}
              className={`relative text-sm font-medium transition-colors hover:text-foreground ${
                activeSection === link.id ? "text-foreground" : "text-muted"
              }`}
            >
              {link.label}

              <span
                className={`absolute -bottom-2 left-0 h-0.5 bg-accent transition-all duration-300 ${
                  activeSection === link.id ? "w-full" : "w-0"
                }`}
              />
            </Link>
          ))}

          {/* Development Dropdown */}
          <div
            className="group relative"
            onMouseLeave={() => setDevelopmentOpen(false)}
          >
            <button
              type="button"
              aria-haspopup="true"
              aria-expanded={developmentOpen}
              onClick={() => setDevelopmentOpen((previous) => !previous)}
              onMouseEnter={() => setDevelopmentOpen(true)}
              className={`flex items-center gap-2 text-sm font-medium transition-colors hover:text-foreground ${
                isDevelopmentPage ? "text-foreground" : "text-muted"
              }`}
            >
              Development

              <span
                className={`text-xs transition-transform duration-300 ${
                  developmentOpen ? "rotate-180" : ""
                }`}
              >
                ▼
              </span>
            </button>

            <div
              className={`absolute right-0 top-full z-50 w-72 pt-4 transition-all duration-300 ${
                developmentOpen
                  ? "visible translate-y-0 opacity-100"
                  : "invisible translate-y-3 opacity-0"
              }`}
            >
              <div className="rounded-2xl border border-border bg-background p-2 shadow-2xl">
                {developmentLinks.map((link) => {
                  const isActive = pathname === link.href;

                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={closeMenus}
                      aria-current={isActive ? "page" : undefined}
                      className={`block rounded-xl px-4 py-3 transition-colors hover:bg-accent-soft ${
                        isActive ? "bg-accent-soft" : ""
                      }`}
                    >
                      <span className="block text-sm font-semibold">
                        {link.label}
                      </span>

                      <span className="mt-1 block text-xs text-muted">
                        {link.description}
                      </span>
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-3">
          <ThemeToggle />

          <Link
            href="/#contact"
            className="hidden rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-background transition hover:opacity-90 sm:inline-flex"
          >
            Let&apos;s Talk ↗
          </Link>

          <button
            type="button"
            onClick={() => setOpen((previous) => !previous)}
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-border transition-colors hover:bg-accent-soft lg:hidden"
          >
            <span className="text-xl">{open ? "×" : "☰"}</span>
          </button>
        </div>
      </nav>

      {/* Mobile Navigation */}
      {open && (
        <div
          id="mobile-navigation"
          className="border-t border-border bg-background px-6 py-4 lg:hidden"
        >
          <div className="flex flex-col">
            {navLinks.map((link) => (
              <Link
                key={link.id}
                href={`/#${link.id}`}
                onClick={closeMenus}
                className={`rounded-lg px-3 py-3 text-sm font-medium transition-colors hover:bg-accent-soft hover:text-foreground ${
                  activeSection === link.id ? "text-foreground" : "text-muted"
                }`}
              >
                {link.label}
              </Link>
            ))}

            {/* Mobile Development Links */}
            <div className="mt-2 border-t border-border pt-3">
              <button
                type="button"
                onClick={() => setDevelopmentOpen((previous) => !previous)}
                aria-expanded={developmentOpen}
                className={`flex w-full items-center justify-between rounded-lg px-3 py-3 text-sm font-semibold transition-colors hover:bg-accent-soft ${
                  isDevelopmentPage ? "text-accent" : ""
                }`}
              >
                Development

                <span
                  className={`text-accent transition-transform duration-300 ${
                    developmentOpen ? "rotate-180" : ""
                  }`}
                >
                  ▼
                </span>
              </button>

              {developmentOpen && (
                <div className="ml-3 flex flex-col border-l border-border pl-3">
                  {developmentLinks.map((link) => {
                    const isActive = pathname === link.href;

                    return (
                      <Link
                        key={link.href}
                        href={link.href}
                        onClick={closeMenus}
                        aria-current={isActive ? "page" : undefined}
                        className={`rounded-lg px-3 py-3 text-sm transition-colors hover:bg-accent-soft hover:text-foreground ${
                          isActive ? "font-semibold text-accent" : "text-muted"
                        }`}
                      >
                        {link.label}
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>

            <Link
              href="/#contact"
              onClick={closeMenus}
              className="mt-3 rounded-full bg-accent px-4 py-3 text-center text-sm font-semibold text-background transition hover:opacity-90"
            >
              Let&apos;s Talk ↗
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
