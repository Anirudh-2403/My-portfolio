# ANIRUDH.OS

Interactive portfolio operating system. Next.js · React · TypeScript · Tailwind CSS · Motion · Lucide.

## Run

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm run start
```

## Edit your content (no component changes needed)

| File | What it controls |
| --- | --- |
| `data/profile.ts` | Name, headline, contact, about text, languages, social links (`null` = hidden) |
| `data/projects.ts` | Projects. Optional fields (`process`, `challenges`, `media`, `links`, `coverImage`) stay hidden until filled |
| `data/experience.ts` | Experience. Empty `highlights` + `needsDetails: true` shows "Role details coming soon" |
| `data/education.ts`, `data/skills.ts` | Education and categorised skills |

## Assets to add

- Résumé: `public/resume/Anirudh-Lakhera-Resume.pdf`
- Project screenshots: `public/images/projects/`, then set `coverImage` in `data/projects.ts`

## Keyboard shortcuts (Desktop view)

| Keys | Action |
| --- | --- |
| `Ctrl/⌘ + K` | Search apps, projects and actions |
| `?` | Show the shortcuts panel |
| `Alt + W` / `Alt + M` / `Alt + Enter` | Close / minimize / maximize the focused window |
| `Alt + .` | Switch to the next window |

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. On [vercel.com](https://vercel.com), choose **Add New → Project**, import the repo, and keep the defaults (framework: Next.js). Every push to `main` then redeploys automatically.
3. **Share previews and sitemap need your site's address.** On Vercel the production URL is picked up automatically. If you use a custom domain, add an environment variable `NEXT_PUBLIC_SITE_URL` (for example `https://your-domain.com`) under Project → Settings → Environment Variables, then redeploy.
4. After deploying, paste the link into LinkedIn or WhatsApp to check the preview card (the image is generated from `app/opengraph-image.tsx`).

Without a site URL the sitemap is empty and the preview image address falls back to localhost, so set it before sharing the link.

## Before you share it

- Replace `public/resume/Anirudh-Lakhera-Resume.pdf` whenever your résumé changes (keep the filename).
- Fill in `links` in `data/profile.ts` (GitHub, LinkedIn, website). Links left as `null` stay hidden everywhere, including the search-engine data.
- Add project screenshots to `public/images/projects/` and set `coverImage` in `data/projects.ts`.
- Edit the About text in `data/profile.ts` so it sounds like you.

## Quality checks run on the production build

- Automated accessibility audit (axe-core, WCAG 2.1 A/AA and best practices): 0 violations across the Dashboard view, project dialog, Desktop view with all windows open, search, shortcuts panel, and mobile.
- Keyboard: skip link, focus-trapped dialogs, Escape to close, focus rings, all windows reachable by Tab.
- Reduced motion: respects the OS setting.
- Lighthouse (mobile, production build): performance 99, accessibility 100, best practices 100, SEO 100.
- Desktop view code loads on demand (about 38 KB), keeping the first page light.
