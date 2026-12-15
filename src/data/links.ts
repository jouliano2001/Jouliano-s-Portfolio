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
    // Drop screenshots in public/work/ and list them here (e.g. "/work/suitefleet-1.webp") to replace the illustration.
    shots: [],
    stack: ["React 19", "TypeScript", "TanStack", "Zustand", "AG Grid", "MapLibre", "Tailwind", "shadcn/ui", "Vitest", "Playwright"],
  },
  next: { stack: ["React", "TypeScript", "Tailwind CSS"] },
};

export const sectionIds = ["about", "work", "skills", "experience", "contact"] as const;
