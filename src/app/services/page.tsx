
import type { Metadata } from "next";
import Services from "@/components/sections/Services";

export const metadata: Metadata = {
  title: "Development Services | Naveen Tanwar",
  description:
    "Explore freelance full stack web development, Java backend, Spring Boot, frontend and AI integration services by Naveen Tanwar.",
};

export default function ServicesPage() {
  return (
    <main className="flex-1">
      <Services />
    </main>
  );
}
