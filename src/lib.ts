export const delay = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

export const pages = ["home", "work", "services", "about", "contact"] as const;
export type Page = (typeof pages)[number];
export const href = (p: Page) => `#${p}`;
