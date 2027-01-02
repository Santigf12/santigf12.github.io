import type { Links, Page, Site, Socials } from "@types";

// Global
export const SITE: Site = {
  TITLE: "Santiago Fuentes",
  DESCRIPTION: "Software engineering portfolio of Santiago Fuentes, featuring professional experience and projects.",
  AUTHOR: "Santiago Fuentes",
};

// Projects Page
export const PROJECTS: Page = {
  TITLE: "Projects",
  DESCRIPTION: "A collection of my software engineering, embedded systems and infrastructure projects.",
};

// Resume Page
export const RESUME: Page = {
  TITLE: "Resume",
  DESCRIPTION: "My professional experience, education and technical skills.",
};

// Navigation
export const LINKS: Links = [
  {
    TEXT: "Home",
    HREF: "/",
  },
  {
    TEXT: "Projects",
    HREF: "/projects",
  },
  {
    TEXT: "Resume",
    HREF: "/resume",
  },
];

// Socials
export const SOCIALS: Socials = [
  {
    NAME: "Email",
    ICON: "email",
    TEXT: "jobs@fuentes.it.com",
    HREF: "mailto:jobs@fuentes.it.com",
  },
  {
    NAME: "GitHub",
    ICON: "github",
    TEXT: "santigf12",
    HREF: "https://github.com/santigf12",
  },
  {
    NAME: "LinkedIn",
    ICON: "linkedin",
    TEXT: "Santiago Fuentes",
    HREF: "https://www.linkedin.com/in/santiago-f-b50079219/",
  },
];
