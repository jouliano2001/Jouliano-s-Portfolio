# Jouliano Adel — Portfolio

Personal site for **Jouliano Adel**, Front-End Engineer (React & TypeScript).

- Pages: Home, Work, Services & pricing, About, Contact (hash-based, no reloads)
- English / Arabic with full RTL, switched instantly
- Light / Dark / System themes
- No backend: all content lives in `src/i18n/en.ts` and `src/i18n/ar.ts`

## Run

```bash
npm install
npm run dev
```

## Edit content

| What | Where |
| --- | --- |
| Text, prices, experience | `src/i18n/en.ts` + `src/i18n/ar.ts` |
| Links, email, project stack, screenshots | `src/data/links.ts` |
| CV | `public/Jouliano-Adel-CV.pdf` |
| Share image | `public/og.png` |

Contact form uses EmailJS when `VITE_APP_EMAILJS_*` variables are set, otherwise it opens the visitor's mail app.
