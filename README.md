# Dhruv Chheda portfolio

Next.js 15 (App Router, static export) + Tailwind. Content lives in `src/data/*`, site constants in `src/lib/site.ts`.

```
yarn install
yarn dev      # http://localhost:3000
yarn build    # static site in out/
```

The contact form uses EmailJS: set `NEXT_PUBLIC_EMAILJS_SERVICE_ID`, `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID` and `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY` (the old `REACT_APP_*` names still work).
