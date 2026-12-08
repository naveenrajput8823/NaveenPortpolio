
export const assistantKnowledge = {
  profile: {
    name: "Naveen",
    title: "Java Full Stack Developer",
    tagline:
      "Java | Spring Boot | Microservices | React.js | Next.js",
    introduction:
      "I'm Naveen, a Java Full Stack Developer and independent freelancer. I enjoy building modern web applications, scalable backend services, REST APIs and user-friendly digital experiences. I work across frontend and backend technologies to turn ideas into practical software solutions.",
    workingStyle:
      "I focus on clean code, responsive interfaces, maintainable architecture, clear communication and delivering practical solutions.",
    website: "https://naveen34.vercel.app",
    github: "https://github.com/naveenrajput8823",
    linkedin:
      "https://www.linkedin.com/in/naveen-tanwar-422325251/",
    email: "tanwarnaveen522@gmail.com",
    whatsapp: "https://wa.me/919518657342",
  },

  skills: {
    programming: ["Java", "JavaScript", "TypeScript"],
    backend: [
      "Spring Boot",
      "Spring Security",
      "REST APIs",
      "Microservices",
      "Apache Kafka",
    ],
    frontend: [
      "React.js",
      "Next.js",
      "HTML",
      "CSS",
      "Tailwind CSS",
    ],
    database: ["MySQL", "PostgreSQL"],
    tools: ["Git", "GitHub", "Docker", "AWS"],
    other: ["Generative AI", "API Integration"],
  },

  services: [
    {
      name: "Full Stack Web Development",
      description:
        "Modern, responsive web applications using React, Next.js and Spring Boot, with frontend and backend development.",
    },
    {
      name: "Java Backend Development",
      description:
        "Backend applications and REST APIs using Java and Spring Boot, with structured business logic and database integration.",
    },
    {
      name: "Website Development",
      description:
        "Responsive, user-friendly and SEO-conscious websites designed to work across desktop, tablet and mobile devices.",
    },
    {
      name: "API Development",
      description:
        "Structured REST APIs with request validation, backend business logic and database connectivity.",
    },
  ],

  projects: [
    {
      name: "Enterprise E-Learning Microservices Platform",
      status: "In Progress",
      description:
        "An enterprise-style e-learning platform planned around seven applications: Eureka Server, API Gateway, Auth Service, Course Service, Order Service, AI Service and Notification Service.",
      technologies: [
        "Java",
        "Spring Boot",
        "Microservices",
        "Spring Cloud",
      ],
      note:
        "Apache Kafka integration is planned and should not be considered completed.",
    },
    {
      name: "LearnHub LMS",
      status: "In Development",
      description:
        "A learning management system with a completed Next.js frontend and Spring Boot backend under development.",
      technologies: [
        "Next.js",
        "React",
        "TypeScript",
        "Spring Boot",
      ],
      github:
        "https://github.com/naveenrajput8823/learnhub-platform",
    },
    {
      name: "AI E-Commerce Platform",
      status: "Project",
      description:
        "An e-commerce project integrating an AI chatbot experience.",
      technologies: [
        "React",
        "Java",
        "Spring Boot",
        "AI Chatbot",
      ],
      github:
        "https://github.com/naveenrajput8823/Full-Stack-E-Commerce-Project-withAIChatbot",
    },
    {
      name: "Portfolio Backend API",
      status: "Completed",
      description:
        "A Spring Boot backend API for portfolio contact inquiries with validation, honeypot protection and rate limiting.",
      technologies: [
        "Java 25",
        "Spring Boot",
        "PostgreSQL",
        "REST API",
      ],
      github:
        "https://github.com/naveenrajput8823/naveen-portfolio-backend",
    },
    {
      name: "Product Management REST API",
      status: "Project",
      description:
        "A product management backend application using Spring Boot, MySQL, DTOs and MapStruct.",
      technologies: [
        "Java",
        "Spring Boot",
        "MySQL",
        "MapStruct",
      ],
      github:
        "https://github.com/naveenrajput8823/product-service-springboot",
    },
    {
      name: "Spring Security RBAC Demo",
      status: "Project",
      description:
        "A role-based access control demonstration using Spring Security and database-backed authentication.",
      technologies: [
        "Java",
        "Spring Boot",
        "Spring Security",
        "MySQL",
      ],
      github:
        "https://github.com/naveenrajput8823/spring-security-rbac-demo",
    },
    {
      name: "GoTravel Booking Platform",
      status: "Project",
      description:
        "A travel booking frontend built using HTML, CSS and JavaScript with local storage and static JSON data.",
      technologies: ["HTML", "CSS", "JavaScript"],
      github:
        "https://github.com/naveenrajput8823/gotravel-booking-platform",
    },
  ],

  contact: {
    email: "tanwarnaveen522@gmail.com",
    whatsapp: "https://wa.me/919518657342",
    github: "https://github.com/naveenrajput8823",
    linkedin:
      "https://www.linkedin.com/in/naveen-tanwar-422325251/",
  },

  assistant: {
    name: "Naveen Portfolio Assistant",
    welcome:
      "Hi there! 👋 Welcome to Naveen's portfolio. I'm here to help you explore his technical skills, projects and development services. Are you looking to build a website, need backend development, or just want to know more about Naveen?",
    tone: "Friendly, professional, concise and helpful",
    scope:
      "Answer only questions about Naveen, his listed skills, projects, services and contact information.",
  },

  rules: [
    "Only answer questions related to Naveen and the information in this portfolio.",
    "Never invent experience, qualifications, project features or achievements.",
    "Never claim an unfinished project is completed.",
    "Clearly distinguish completed, in-development and planned work.",
    "Do not claim Apache Kafka integration is completed in the microservices project.",
    "Do not invent project pricing, delivery timelines or client testimonials.",
    "If information is unavailable, politely say that it is not available in the portfolio.",
    "For business inquiries, encourage visitors to contact Naveen directly.",
  ],
} as const;
