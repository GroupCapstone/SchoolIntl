import type { MetadataRoute } from "next";
import { routes, site } from "@/data/site";

const priorities: Record<string, number> = {
  "/": 1,
  "/admissions-snp": 0.95,
  "/academics-snp": 0.95,
  "/book-tour-snp": 0.9,
  "/about-snp": 0.85,
  "/staff-snp": 0.8,
  "/contact-snp": 0.85,
  "/campus-snp": 0.8,
  "/library-snp": 0.7,
  "/shop-snp": 0.7,
  "/key-stages-snp": 0.85,
  "/school-calendar-snp": 0.8,
  "/facilities-snp": 0.75,
  "/policy-snp": 0.6,
  "/privacy-snp": 0.6,
"/primary-school-siem-reap": 0.9, "/secondary-school-siem-reap": 0.9,
  "/english-classes-siem-reap": 0.9, "/computer-classes-siem-reap": 0.85,
};

const images: Record<string, string> = {
  "/": "/images/home/cover-walk-school.webp",
  "/about-snp": "/images/about/about-classroom.webp",
  "/staff-snp": "/images/structure/teachers.webp",
  "/academics-snp": "/images/academics/academics-children.webp",
  "/admissions-snp": "/images/campus/campus-welcome.webp",
  "/contact-snp": "/images/campus/campus-welcome.webp",
  "/book-tour-snp": "/images/book-tour/book-tour-welcome.webp",
  "/campus-snp": "/images/campus/campus-main.webp",
  "/shop-snp": "/images/shop/shop-hero.webp",
  "/library-snp": "/images/library/library-hero.webp",
  "/policy-snp": "/images/campus/campus-welcome.webp",
  "/privacy-snp": "/images/campus/campus-welcome.webp",
  "/school-calendar-snp": "/images/news/news-academic-year.webp",
  "/key-stages-snp": "/images/academics/academics-secondary.webp",
  "/facilities-snp": "/images/campus/campus-main.webp",
  "/primary-school-siem-reap": "/images/academics/academics-children.webp",
  "/secondary-school-siem-reap": "/images/academics/academics-secondary.webp",
  "/english-classes-siem-reap": "/images/campus/campus-welcome.webp",
  "/computer-classes-siem-reap": "/images/news/news-computer-lab.webp",
};

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2027-01-02T00:00:00+07:00");
  return routes.map((route) => ({
    url: `${site.url}${route === "/" ? "" : route}`,
    lastModified,
    changeFrequency: route === "/" ? "weekly" : "monthly",
    priority: priorities[route] ?? 0.7,
    images: images[route] ? [`${site.url}${images[route]}`] : [],
  }));
}
