export const email = "joulianoadel@gmail.com";
export const cvUrl = "/Jouliano-Adel-CV.pdf";
export const siteUrl = "https://jouliano-s-portfolio.vercel.app";

export const socials = [
  { name: "GitHub", href: "https://github.com/jouliano2001" },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/joulianoadel2001/" },
] as const;

export const projectMeta: Record<string, { url?: string; stack: string[]; shots?: string[] }> = {
  suitefleet: {
    url: "https://www.suitefleet.com/",
    // Screens from SuiteFleet's public interactive demo (docs.suitefleet.com/interactive-demo). Order matches t.work.suitefleet.shots.
    shots: ["/work/suitefleet-1.webp", "/work/suitefleet-2.webp", "/work/suitefleet-3.webp"],
    stack: ["React 19", "TypeScript", "TanStack", "Zustand", "AG Grid", "MapLibre", "Tailwind", "shadcn/ui", "Vitest", "Playwright"],
  },
  next: { stack: ["React", "TypeScript", "Tailwind CSS"] },
};

export const sectionIds = ["about", "work", "skills", "experience", "contact"] as const;
