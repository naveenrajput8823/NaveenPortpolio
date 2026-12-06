
import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://naveen34.vercel.app";

  const pages = [
    "",
    "/about",
    "/projects",
    "/services",
    "/website-development",
    "/java-spring-boot-developer",
    "/contact",
  ];

  return pages.map((path) => ({
    url: `${base}${path}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority:
      path === ""
        ? 1
        : path === "/website-development" ||
            path === "/java-spring-boot-developer"
          ? 0.9
          : 0.8,
  }));
}
