# Sohail Sarwar (`agentic-liahos`) — AI Systems Portfolio

Executive, light-first portfolio built with **Next.js (Static Export)**, **TypeScript**, and **Tailwind CSS**—ready for free deployment on **Netlify** or **Vercel**.

## Features
- **Interactive Sahara Policy Gate Lab:** Live deterministic policy evaluator (`ALLOW` / `NEEDS_APPROVAL` / `DENY`) with real-time audit log JSON.
- **Visual Case Studies:** Architecture slides and modal breakdowns for **Sahara**, **GPal (LeanBulk)**, **FinSight AI**, and **HGT-Traffic**.
- **Client Lead Capture:** Static Netlify Forms support (`public/__forms.html` + `netlify.toml`) plus direct LinkedIn/GitHub/Resume links.

## Local Development
```bash
npm install
npm run dev
```

## Production Build (Static `out/`)
```bash
npm run build
```

## Free Deployment
- **Netlify:** Connect the GitHub repo (`agentic-liahos/portfolio`) in Netlify (`netlify.toml` auto-configures `npm run build` -> `out`).
- **Vercel:** Import the GitHub repo in Vercel (Next.js preset; or output `out` directory).
