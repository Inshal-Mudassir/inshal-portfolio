# Inshal Mudassir — Developer Portfolio

A responsive, X-inspired personal developer portfolio built with Next.js App Router, React, TypeScript, Tailwind CSS, Motion, and Lucide icons. The layout uses a left navigation rail, a readable central content column, and a compact profile/highlights rail on wide screens. On mobile it becomes a single-column experience.

## Local development

Requirements: Node.js 20.9+ (or a Node.js version supported by your Hostinger plan) and npm.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000.

## Production commands

```bash
npm install
npm run lint
npm run typecheck
npm run build
npm run start
```

The production server binds to `0.0.0.0`, which is suitable for managed Node.js web application hosting. The project uses the standard Next.js Node server; it does not require a Vercel adapter.

## Hostinger Node.js Web App deployment

Hostinger's exact control-panel labels and supported Node.js versions can vary by plan and product version. Use the Node.js Web App / Node.js application deployment flow in hPanel, not static PHP hosting.

1. Push this project to a GitHub repository.
2. In Hostinger hPanel, open Websites and create/select a Node.js Web App.
3. Connect the GitHub repository and choose the production branch.
4. Select a Node.js version supported by Hostinger and compatible with this Next.js version (Node 20.9+ is the project baseline).
5. Set the application root to the repository root.
6. Set the install command to `npm install`.
7. Set the build command to `npm run build`.
8. Set the start command to `npm run start`.
9. Add the environment variables listed below in the app's environment-variable settings.
10. Deploy/restart the app and confirm the assigned Hostinger app URL loads.
11. In the domain management area, connect `inshal.site` to this Node.js app. Follow the DNS records Hostinger displays; do not guess A/CNAME values.
12. Enable SSL/HTTPS in hPanel after DNS points to the app, then verify `https://inshal.site`.
13. For later changes, push to the connected GitHub branch and use Hostinger's redeploy/restart workflow.

If Hostinger presents a required port setting, follow the port value supplied by the platform. The `next start -H 0.0.0.0` command allows the platform to route traffic to the process.

## Contact form setup

The form posts to `/api/contact`. The endpoint validates data with Zod, checks a honeypot field, applies a simple process-local rate limit, and sends mail through Resend. It does not report success if delivery is unavailable.

Configure these environment variables in Hostinger (and locally in `.env.local`):

- `RESEND_API_KEY` — API key from Resend.
- `CONTACT_TO` — the real inbox that should receive messages.
- `CONTACT_FROM` — a sender address/domain verified with Resend.
- `NEXT_PUBLIC_SITE_URL` — `https://inshal.site`.

For production, verify your sending domain with Resend. The included process-local rate limiter is a basic deterrent; for stronger protection use a persistent/shared rate-limit service if the app is scaled across multiple instances.

## Before going live

- Replace placeholder social profile URLs in `lib/data.ts` with the correct GitHub, LinkedIn, Instagram, and X URLs.
- Add your real resume as `public/resume.pdf`.
- Confirm every listed technology matches your actual experience.
- Confirm the University Result System technology stack before adding it.
- Add verified education details and certifications only when available.
- Add a real profile photo if you want one; the current design uses a typographic monogram avatar.
- Configure Resend and test an actual message end-to-end.

## Notes

- No fabricated employment history, awards, certifications, statistics, or project links are shown.
- Social links and resume are placeholders until replaced.
- The source code is prepared for standard Node.js hosting but has **not** been deployed or production-tested on your Hostinger account.
