
"use client";

import { useEffect, useState } from "react";
import emailjs from "@emailjs/browser";

const EMAIL = "tanwarnaveen522@gmail.com";
const WHATSAPP = "https://wa.me/919518657342";

const SERVICES = [
  "Full Stack Web App",
  "Java Backend / REST API",
  "Frontend Website",
  "AI Integration",
  "E-Commerce Development",
  "Microservices Development",
  "Other",
];

const BUDGETS = [
  "Not decided",
  "Under ₹15,000",
  "₹15,000 – ₹50,000",
  "₹50,000 – ₹1,00,000",
  "₹1,00,000 – ₹5,00,000",
  "Above ₹5,00,000",
];

const field =
  "w-full rounded-xl border border-border bg-surface px-4 py-3.5 text-sm text-foreground placeholder:text-muted outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/10";

type FormStatus = "idle" | "sending" | "done" | "error";

type ProjectInquiryPrefill = {
  service: string;
  budget: string;
  message: string;
};

export default function Contact() {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [statusMessage, setStatusMessage] = useState("");

  const [service, setService] = useState("Full Stack Web App");
  const [budget, setBudget] = useState("Not decided");
  const [message, setMessage] = useState("");

  useEffect(() => {
    function handleProjectInquiry(event: Event) {
      const customEvent =
        event as CustomEvent<ProjectInquiryPrefill>;

      const inquiry = customEvent.detail;

      if (!inquiry) return;

      if (SERVICES.includes(inquiry.service)) {
        setService(inquiry.service);
      }

      if (BUDGETS.includes(inquiry.budget)) {
        setBudget(inquiry.budget);
      }

      setMessage(inquiry.message);
      setStatus("idle");
      setStatusMessage("");
    }

    window.addEventListener(
      "portfolio-project-inquiry",
      handleProjectInquiry
    );

    return () => {
      window.removeEventListener(
        "portfolio-project-inquiry",
        handleProjectInquiry
      );
    };
  }, []);

  function validateForm(data: Record<string, string>) {
    const name = data.name?.trim() ?? "";
    const email = data.email?.trim() ?? "";
    const phone = data.phone?.trim() ?? "";
    const messageValue = data.message?.trim() ?? "";

    const namePattern =
      /^[\p{L}\p{M}][\p{L}\p{M}\s.'-]{1,59}$/u;

    if (
      name.length < 2 ||
      name.length > 60 ||
      !namePattern.test(name)
    ) {
      return "Please enter a valid name using 2–60 characters. Numbers and special symbols are not allowed.";
    }

    const emailPattern =
      /^(?!.*\.\.)[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)+$/;

    if (
      email.length > 150 ||
      !emailPattern.test(email) ||
      email.split("@")[1]?.split(".").some(
        (part) =>
          !part ||
          part.startsWith("-") ||
          part.endsWith("-")
      )
    ) {
      return "Please enter a valid email address.";
    }

    if (phone) {
      const phonePattern = /^\+?[0-9\s()-]+$/;
      const digits = phone.replace(/\D/g, "");

      if (
        !phonePattern.test(phone) ||
        digits.length < 7 ||
        digits.length > 15
      ) {
        return "Please enter a valid phone number, including country code if applicable.";
      }
    }

    if (messageValue.length < 5) {
      return "Please provide more details about your project (at least 5 characters).";
    }

    if (messageValue.length > 2000) {
      return "Your message must not exceed 2,000 characters.";
    }

    if (!SERVICES.includes(data.service)) {
      return "Please select a valid service.";
    }

    if (!BUDGETS.includes(data.budget)) {
      return "Please select a valid project budget.";
    }

    return null;
  }

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (status === "sending") return;

    const form = e.currentTarget;
    const formData = new FormData(form);

    const data = Object.fromEntries(
      formData.entries()
    ) as Record<string, string>;

    if (data.website?.trim()) {
      form.reset();
      setService("Full Stack Web App");
      setBudget("Not decided");
      setMessage("");
      setStatus("done");
      setStatusMessage("Thank you. Your inquiry has been received.");
      return;
    }

    const validationError = validateForm(data);

    if (validationError) {
      setStatus("idle");
      setStatusMessage(validationError);
      return;
    }

    const name = data.name.trim().replace(/\s+/g, " ");
    const email = data.email.trim().toLowerCase();
    const phone = data.phone.trim();
    const messageValue = data.message.trim();
    const selectedService = data.service;
    const selectedBudget = data.budget;

    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

    setStatus("sending");
    setStatusMessage("");

    try {
      if (!serviceId || !templateId || !publicKey) {
        throw new Error("EmailJS configuration is missing.");
      }

      await emailjs.send(
        serviceId,
        templateId,
        {
          name,
          email,
          phone: phone || "Not provided",
          service: selectedService,
          budget: selectedBudget,
          message: messageValue,
        },
        publicKey
      );

      setStatus("done");
      setStatusMessage(
        "Thank you for your inquiry! Your message has been received. I will get back to you shortly."
      );

      form.reset();
      setService("Full Stack Web App");
      setBudget("Not decided");
      setMessage("");
    } catch (error) {
      console.error("Contact form submission failed:", error);

      setStatus("error");
      setStatusMessage(
        "Unable to submit your inquiry. Please try again or contact me directly at tanwarnaveen522@gmail.com."
      );
    }
  }

  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-border bg-surface px-6 py-24 text-foreground sm:px-10 lg:px-16"
    >
      <div className="pointer-events-none absolute -left-32 top-20 h-80 w-80 rounded-full bg-accent/10 blur-[120px]" />

      <div className="relative mx-auto max-w-6xl">
        <div className="mb-14 max-w-2xl">
          <span className="text-sm font-semibold uppercase tracking-[0.25em] text-accent">
            Get in Touch
          </span>

          <h2 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
            Let&apos;s Build Your Project{" "}
            <span className="text-accent">Together.</span>
          </h2>

          <p className="mt-5 leading-8 text-muted">
            Share your project requirements, goals, and expectations.
            I typically respond within 24 hours, and the initial
            consultation is completely free.
          </p>
        </div>

        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="space-y-4">
            {[
              {
                label: "Email",
                value: EMAIL,
                href: `mailto:${EMAIL}`,
              },
              {
                label: "WhatsApp",
                value: "+91 95186 57342",
                href: WHATSAPP,
              },
              {
                label: "LinkedIn",
                value: "linkedin.com/in/naveen-tanwar-422325251",
                href: "https://www.linkedin.com/in/naveen-tanwar-422325251/",
              },
            ].map((contact) => (
              <a
                key={contact.label}
                href={contact.href}
                target={contact.label === "Email" ? undefined : "_blank"}
                rel={
                  contact.label === "Email"
                    ? undefined
                    : "noopener noreferrer"
                }
                className="block rounded-2xl border border-border bg-background p-6 transition duration-300 hover:-translate-y-1 hover:border-accent hover:shadow-lg"
              >
                <p className="text-xs uppercase tracking-wider text-muted">
                  {contact.label}
                </p>

                <p className="mt-2 break-all text-foreground">
                  {contact.value}
                </p>
              </a>
            ))}

            <p className="flex items-center gap-2 pt-2 text-sm text-muted">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              Available for Freelance and Remote Opportunities
            </p>
          </div>

          <form
            onSubmit={submit}
            className="relative grid gap-4 rounded-2xl border border-border bg-background p-6 shadow-sm sm:p-8"
          >
            <div className="mb-2">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                Start a Conversation
              </span>

              <h3 className="mt-2 text-2xl font-semibold text-foreground">
                Tell Me About Your Project
              </h3>

              <p className="mt-2 text-sm leading-6 text-muted">
                Fill out the details below. I&apos;ll review your requirements
                and get back to you with the next steps.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <input
                name="name"
                type="text"
                required
                minLength={2}
                maxLength={60}
                autoComplete="name"
                placeholder="Your Full Name"
                aria-label="Your Full Name"
                className={field}
              />

              <input
                name="email"
                type="email"
                required
                maxLength={150}
                autoComplete="email"
                placeholder="Your Email Address"
                aria-label="Your Email Address"
                className={field}
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <input
                name="phone"
                type="tel"
                maxLength={20}
                autoComplete="tel"
                placeholder="Phone / WhatsApp (Optional)"
                aria-label="Phone or WhatsApp Number"
                className={field}
              />

              <select
                name="budget"
                aria-label="Project Budget"
                className={field}
                value={budget}
                onChange={(event) => setBudget(event.target.value)}
              >
                {BUDGETS.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            <select
              name="service"
              aria-label="Service Required"
              className={field}
              value={service}
              onChange={(event) => setService(event.target.value)}
            >
              {SERVICES.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>

            <textarea
              name="message"
              required
              minLength={5}
              maxLength={2000}
              rows={5}
              aria-label="Project Details"
              placeholder="Describe your project, key requirements, expected features, and timeline..."
              className={field}
              value={message}
              onChange={(event) => setMessage(event.target.value)}
            />

            <div
              aria-hidden="true"
              className="absolute -left-[9999px] h-0 w-0 overflow-hidden"
            >
              <label htmlFor="contact-website">
                Leave this field empty
              </label>

              <input
                id="contact-website"
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
              />
            </div>

            <button
              type="submit"
              disabled={status === "sending"}
              className="group flex w-full items-center justify-center gap-2 rounded-xl bg-accent px-6 py-4 text-sm font-semibold text-background shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
            >
              {status === "sending" ? (
                <>
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-current/30 border-t-current" />
                  Sending Your Inquiry...
                </>
              ) : (
                <>
                  Send Project Inquiry
                  <span className="transition-transform duration-300 group-hover:translate-x-1">
                    ↗
                  </span>
                </>
              )}
            </button>

            {statusMessage && (
              <p
                role="status"
                aria-live="polite"
                className={`text-sm leading-6 ${
                  status === "done"
                    ? "text-emerald-500"
                    : status === "error"
                      ? "text-amber-500"
                      : "text-rose-500"
                }`}
              >
                {statusMessage}
              </p>
            )}

            <p className="text-xs leading-5 text-muted">
              Your contact information will only be used to respond
              to your project inquiry.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
