
"use client";

import { useEffect, useRef, useState } from "react";
import { assistantKnowledge } from "@/data/assistantKnowledge";

type ProjectStage = "type" | "features" | "budget" | "timeline" | null;
type OptionStage = Exclude<ProjectStage, null>;

type ProjectDraft = {
    type: string;
    features: string;
    budget: string;
    timeline: string;
};

type Message = {
    id: string;
    role: "user" | "assistant";
    text: string;
    options?: string[];
    optionStage?: OptionStage;
    projectSummary?: string;
    projectInquiry?: ProjectDraft;
};

const suggestions = [
    "Who is Naveen?",
    "What are his technical skills?",
    "Tell me about his projects",
    "Tell me about the Microservices project",
    "Is he available for freelance work?",
    "I want to build a website",
];

const projectTypes = [
    "Business / Company Website",
    "Personal Portfolio Website",
    "E-Commerce Website",
    "Educational / LMS Website",
    "Custom Web Application",
    "Other Project",
];

const projectBudgets = [
    "Not decided",
    "Under ₹15,000",
    "₹15,000 – ₹50,000",
    "₹50,000 – ₹1,00,000",
    "₹1,00,000 – ₹5,00,000",
    "Above ₹5,00,000",
];

const projectTimelines = [
    "As soon as possible",
    "Within 2–4 weeks",
    "Within 1–2 months",
    "Within 3 months",
    "Flexible / Not decided",
];

const serviceMap: Record<string, string> = {
    "Business / Company Website": "Frontend Website",
    "Personal Portfolio Website": "Frontend Website",
    "E-Commerce Website": "E-Commerce Development",
    "Educational / LMS Website": "Full Stack Web App",
    "Custom Web Application": "Full Stack Web App",
    "Other Project": "Other",
};

function normalize(value: string) {
    return value
        .toLowerCase()
        .replace(/[^a-z0-9\s]/g, " ")
        .replace(/\s+/g, " ")
        .trim();
}

function isWebsiteInquiry(question: string) {
    const q = normalize(question);

    const websiteWords = [
        "website",
        "web site",
        "web development",
        "site",
        "web app",
        "web application",
        "software",
        "application",
    ];

    const intentWords = [
        "need",
        "want",
        "build",
        "make",
        "create",
        "develop",
        "hire",
        "banwani",
        "banwana",
        "banani",
        "banado",
        "banwa",
        "chahiye",
        "karwani",
        "karwana",
        "required",
        "looking for",
        "mujhe",
    ];

    return (
        (intentWords.some((word) => q.includes(word)) &&
            websiteWords.some((word) => q.includes(word))) ||
        q.includes("website ban") ||
        q.includes("site ban")
    );
}

function getAnswer(question: string): string {
    const q = normalize(question);

    if (
        /\b(hi|hello|hey|namaste|good morning|good evening)\b/.test(q)
    ) {
        return "Hello! 👋 I'm Naveen's Portfolio Assistant. You can ask me about his skills, projects, experience, services or contact details.";
    }

    if (
        q.includes("who is naveen") ||
        q.includes("about naveen") ||
        q.includes("introduce naveen")
    ) {
        return `${assistantKnowledge.profile.name} is a ${assistantKnowledge.profile.title}. ${assistantKnowledge.profile.introduction}`;
    }

    if (
        q.includes("skill") ||
        q.includes("technology") ||
        q.includes("tech stack") ||
        q.includes("programming language")
    ) {
        const skills = assistantKnowledge.skills;

        return `Here are Naveen's technical skills:

Programming: ${skills.programming.join(", ")}

Backend: ${skills.backend.join(", ")}

Frontend: ${skills.frontend.join(", ")}

Database: ${skills.database.join(", ")}

Tools: ${skills.tools.join(", ")}

Other: ${skills.other.join(", ")}`;
    }

    if (
        q.includes("microservice") ||
        q.includes("e learning") ||
        q.includes("elearning")
    ) {
        const project = assistantKnowledge.projects[0];

        return `${project.name}

Status: ${project.status}

${project.description}

Technologies: ${project.technologies.join(", ")}

Note: ${project.note}`;
    }

    if (
        q.includes("project") ||
        q.includes("portfolio work") ||
        q.includes("built")
    ) {
        return `Naveen's portfolio includes:

${assistantKnowledge.projects
    .map(
        (project, index) =>
            `${index + 1}. ${project.name} (${project.status})`
    )
    .join("\n")}

Ask me about any project to know more.`;
    }

    if (
        q.includes("freelance") ||
        q.includes("service") ||
        q.includes("hire") ||
        q.includes("work with") ||
        q.includes("available")
    ) {
        return `Naveen works as an independent freelancer.

Services:

${assistantKnowledge.services
    .map(
        (service) =>
            `• ${service.name}: ${service.description}`
    )
    .join("\n\n")}

For a project discussion, you can connect with Naveen through WhatsApp or the Contact Form.`;
    }

    if (
        q.includes("experience") ||
        q.includes("internship") ||
        q.includes("work history")
    ) {
        return "You can explore Naveen's Experience section on this portfolio for his internship and professional background. I don't have additional verified experience details available here.";
    }

    if (
        q.includes("contact") ||
        q.includes("email") ||
        q.includes("whatsapp") ||
        q.includes("linkedin") ||
        q.includes("github")
    ) {
        return `You can connect with Naveen here:

Email: ${assistantKnowledge.contact.email}

GitHub: ${assistantKnowledge.contact.github}

LinkedIn: ${assistantKnowledge.contact.linkedin}

WhatsApp: ${assistantKnowledge.contact.whatsapp}`;
    }

    if (q.includes("resume") || q.includes("cv")) {
        return "You can explore the portfolio's Resume or Contact section for available professional details. Please use the portfolio's resume download option if available.";
    }

    if (
        q.includes("kafka") ||
        q.includes("docker") ||
        q.includes("aws") ||
        q.includes("spring boot")
    ) {
        return `Naveen's listed technical skills include: ${assistantKnowledge.skills.backend.join(", ")}. For project-specific implementation status, please check the relevant project details on this portfolio.`;
    }

    return "I can help with questions about Naveen's profile, technical skills, projects, services and contact details. You can also tell me about a website or application you want to build. 😊";
}

function createProjectSummary(project: ProjectDraft) {
    return `Hello Naveen! I would like to discuss a new project.

Project Type: ${project.type}

Required Features:
${project.features}

Estimated Budget: ${project.budget}

Expected Timeline: ${project.timeline}

I would like to discuss the requirements and next steps.`;
}

export default function PortfolioAssistant() {
    const [isOpen, setIsOpen] = useState(false);
    const [input, setInput] = useState("");
    const [isTyping, setIsTyping] = useState(false);

    const [projectStage, setProjectStage] =
        useState<ProjectStage>(null);

    const [projectDraft, setProjectDraft] = useState<ProjectDraft>({
        type: "",
        features: "",
        budget: "",
        timeline: "",
    });

    const [messages, setMessages] = useState<Message[]>([
        {
            id: "welcome",
            role: "assistant",
            text: "Hi! 👋 I'm Naveen's Portfolio Assistant. Ask me about his skills, projects, services or experience. If you need a website or application, I can also help you discuss your project requirements.",
        },
    ]);

    const messagesEndRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        const timer = window.setTimeout(() => {
            setIsOpen(true);
        }, 4000);

        return () => window.clearTimeout(timer);
    }, []);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({
            behavior: "smooth",
        });
    }, [messages, isTyping]);

    function addAssistantMessage(
        text: string,
        options?: string[],
        optionStage?: OptionStage,
        projectSummary?: string,
        projectInquiry?: ProjectDraft
    ) {
        setMessages((previous) => [
            ...previous,
            {
                id: crypto.randomUUID(),
                role: "assistant",
                text,
                options,
                optionStage,
                projectSummary,
                projectInquiry,
            },
        ]);
    }

    function handleProjectConversation(question: string) {
        if (projectStage === "type") {
            setProjectDraft((previous) => ({
                ...previous,
                type: question,
            }));

            setProjectStage("features");

            addAssistantMessage(
                "Great choice! What features would you like in your project?\n\nFor example: Login / Signup, Admin Dashboard, Payment Gateway, Product Management, Booking System or any other functionality.\n\nYou can describe your requirements in your own words."
            );

            return;
        }

        if (projectStage === "features") {
            setProjectDraft((previous) => ({
                ...previous,
                features: question,
            }));

            setProjectStage("budget");

            addAssistantMessage(
                "Thanks for sharing your requirements! What is your approximate project budget?",
                projectBudgets,
                "budget"
            );

            return;
        }

        if (projectStage === "budget") {
            setProjectDraft((previous) => ({
                ...previous,
                budget: question,
            }));

            setProjectStage("timeline");

            addAssistantMessage(
                "Understood! When would you like your project to be completed?",
                projectTimelines,
                "timeline"
            );

            return;
        }

        if (projectStage === "timeline") {
            const completedProject: ProjectDraft = {
                ...projectDraft,
                timeline: question,
            };

            setProjectDraft(completedProject);
            setProjectStage(null);

            const summary = createProjectSummary(completedProject);

            addAssistantMessage(
                `Thank you! Your project requirements have been collected. 🎉

Here is your project summary:

Project: ${completedProject.type}

Features: ${completedProject.features}

Budget: ${completedProject.budget}

Timeline: ${completedProject.timeline}

You can now share these details directly with Naveen or submit your inquiry through the Contact Form.`,
                undefined,
                undefined,
                summary,
                completedProject
            );
        }
    }

    function sendMessage(value: string) {
        const question = value.trim();

        if (!question || isTyping) return;

        const userMessage: Message = {
            id: crypto.randomUUID(),
            role: "user",
            text: question,
        };

        setMessages((previous) => [
            ...previous,
            userMessage,
        ]);

        setInput("");
        setIsTyping(true);

        window.setTimeout(() => {
            if (projectStage) {
                handleProjectConversation(question);
                setIsTyping(false);
                return;
            }

            if (isWebsiteInquiry(question)) {
                setProjectDraft({
                    type: "",
                    features: "",
                    budget: "",
                    timeline: "",
                });

                setProjectStage("type");

                addAssistantMessage(
                    "Absolutely! I can help you get started with your project. 🚀\n\nWhat type of website or application are you planning?",
                    projectTypes,
                    "type"
                );

                setIsTyping(false);
                return;
            }

            addAssistantMessage(getAnswer(question));
            setIsTyping(false);
        }, 650);
    }

    function startNewProject() {
        setProjectStage("type");

        setProjectDraft({
            type: "",
            features: "",
            budget: "",
            timeline: "",
        });

        addAssistantMessage(
            "Sure! Let's start a new project inquiry. What type of website or application do you need?",
            projectTypes,
            "type"
        );
    }

    function continueToContact(project: ProjectDraft) {
        const inquiry = {
            service: serviceMap[project.type] || "Other",
            budget: project.budget,
            message: `Project Type: ${project.type}\n\nRequired Features:\n${project.features}\n\nExpected Timeline: ${project.timeline}`,
        };

        window.dispatchEvent(
            new CustomEvent("portfolio-project-inquiry", {
                detail: inquiry,
            })
        );

        setIsOpen(false);

        window.setTimeout(() => {
            document.getElementById("contact")?.scrollIntoView({
                behavior: "smooth",
                block: "start",
            });
        }, 100);
    }

    return (
        <div className="fixed bottom-24 right-6 z-[100] flex flex-col items-end gap-3">
            {isOpen && (
                <section
                    role="dialog"
                    aria-label="Naveen Portfolio Assistant"
                    className="flex h-[min(650px,80vh)] w-[min(380px,calc(100vw-32px))] flex-col overflow-hidden rounded-2xl border border-border bg-background shadow-2xl"
                >
                    <header className="flex items-center gap-3 border-b border-border bg-surface p-4">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent text-white">
                            <span className="text-xl">✦</span>
                        </div>

                        <div className="min-w-0 flex-1">
                            <h2 className="font-semibold text-foreground">
                                Naveen AI Assistant
                            </h2>
                            <p className="text-xs text-muted">
                                Portfolio assistant · Online
                            </p>
                        </div>

                        <button
                            type="button"
                            onClick={() => setIsOpen(false)}
                            aria-label="Close assistant"
                            className="rounded-lg p-2 text-muted transition hover:bg-background hover:text-foreground"
                        >
                            ✕
                        </button>
                    </header>

                    <div
                        className="flex-1 space-y-4 overflow-y-auto p-4"
                        aria-live="polite"
                    >
                        {messages.map((message) => (
                            <div
                                key={message.id}
                                className={`flex flex-col ${
                                    message.role === "user"
                                        ? "items-end"
                                        : "items-start"
                                }`}
                            >
                                <div
                                    className={`max-w-[88%] whitespace-pre-wrap break-words rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                                        message.role === "user"
                                            ? "rounded-br-md bg-accent text-white"
                                            : "rounded-bl-md border border-border bg-surface text-foreground"
                                    }`}
                                >
                                    {message.text}
                                </div>

                                {message.options &&
                                    message.options.length > 0 && (
                                        <div className="mt-3 flex w-[88%] flex-col gap-2">
                                            {message.options.map((option) => (
                                                <button
                                                    key={option}
                                                    type="button"
                                                    disabled={
                                                        isTyping ||
                                                        projectStage !== message.optionStage
                                                    }
                                                    onClick={() =>
                                                        sendMessage(option)
                                                    }
                                                    className="w-full rounded-xl border border-border bg-background px-3 py-2.5 text-left text-xs font-medium text-foreground transition hover:border-accent hover:bg-accent/10 disabled:cursor-not-allowed disabled:opacity-50"
                                                >
                                                    {option} →
                                                </button>
                                            ))}
                                        </div>
                                    )}

                                {message.projectSummary &&
                                    message.projectInquiry && (
                                        <div className="mt-3 flex w-[88%] flex-col gap-2">
                                            <a
                                                href={`${assistantKnowledge.contact.whatsapp}?text=${encodeURIComponent(message.projectSummary)}`}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="flex items-center justify-center gap-2 rounded-xl bg-green-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-green-700"
                                            >
                                                💬 Send Project on WhatsApp
                                            </a>

                                            <button
                                                type="button"
                                                onClick={() =>
                                                    continueToContact(message.projectInquiry!)
                                                }
                                                className="flex items-center justify-center gap-2 rounded-xl border border-accent bg-accent/10 px-4 py-3 text-sm font-semibold text-foreground transition hover:bg-accent/20"
                                            >
                                                ✉️ Continue to Contact Form
                                            </button>

                                            <button
                                                type="button"
                                                onClick={startNewProject}
                                                className="rounded-xl border border-border px-4 py-2.5 text-xs font-medium text-muted transition hover:border-accent hover:text-foreground"
                                            >
                                                Start Another Project
                                            </button>
                                        </div>
                                    )}
                            </div>
                        ))}

                        {isTyping && (
                            <div className="flex justify-start">
                                <div className="rounded-2xl rounded-bl-md border border-border bg-surface px-4 py-3 text-sm text-muted">
                                    <span className="animate-pulse">
                                        Thinking...
                                    </span>
                                </div>
                            </div>
                        )}

                        {messages.length === 1 && (
                            <div className="space-y-2 pt-2">
                                <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                                    Suggested questions
                                </p>

                                {suggestions.map((suggestion) => (
                                    <button
                                        key={suggestion}
                                        type="button"
                                        onClick={() =>
                                            sendMessage(suggestion)
                                        }
                                        disabled={isTyping}
                                        className="block w-full rounded-xl border border-border px-3 py-2.5 text-left text-xs text-foreground transition hover:border-accent hover:bg-accent/10 disabled:opacity-50"
                                    >
                                        {suggestion} →
                                    </button>
                                ))}
                            </div>
                        )}

                        <div ref={messagesEndRef} />
                    </div>

                    <form
                        onSubmit={(event) => {
                            event.preventDefault();
                            sendMessage(input);
                        }}
                        className="flex items-center gap-2 border-t border-border bg-surface p-3"
                    >
                        <input
                            ref={inputRef}
                            value={input}
                            onChange={(event) =>
                                setInput(event.target.value)
                            }
                            placeholder={
                                projectStage === "features"
                                    ? "Describe required features..."
                                    : projectStage === "type"
                                      ? "Choose a project type above..."
                                      : "Ask about Naveen..."
                            }
                            maxLength={300}
                            aria-label="Ask a question"
                            className="min-w-0 flex-1 rounded-xl border border-border bg-background px-3 py-3 text-sm text-foreground outline-none transition placeholder:text-muted focus:border-accent"
                        />

                        <button
                            type="submit"
                            disabled={!input.trim() || isTyping}
                            aria-label="Send message"
                            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
                        >
                            ➤
                        </button>
                    </form>

                    <p className="border-t border-border bg-surface px-3 py-2 text-center text-[10px] text-muted">
                        Answers are based on information available in this portfolio.
                    </p>
                </section>
            )}

            <button
                type="button"
                onClick={() =>
                    setIsOpen((previous) => !previous)
                }
                aria-label={
                    isOpen
                        ? "Close portfolio assistant"
                        : "Open portfolio assistant"
                }
                aria-expanded={isOpen}
                className="floating-pop flex h-14 w-14 items-center justify-center rounded-full bg-accent text-2xl text-white shadow-xl transition duration-300 hover:scale-105 hover:shadow-2xl"
            >
                {isOpen ? "✕" : "✦"}
            </button>
        </div>
    );
}
