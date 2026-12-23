# elortech.com

The Elortech website: Next.js 16 (App Router), deployed on Vercel.

## Run locally

```bash
npm install
npm run dev     # http://localhost:3000
```

## Environment variables (Vercel → Project → Settings → Environment Variables)

| Name | What it does |
| --- | --- |
| `RESEND_API_KEY` | Lets the contact form send email through Resend. Without it the form asks people to use WhatsApp or email instead. |
| `CONTACT_TO` | Inbox for enquiries. Default `info@elortech.com`. |
| `CONTACT_FROM` | Sender, on a domain verified in Resend. Default `Elortech Website <website@elortech.com>`. |
| `NEXT_PUBLIC_GA_ID` | Google Analytics 4 Measurement ID (`G-…`). Analytics and the cookie banner only appear when this is set, and analytics only loads after a visitor accepts. |

After adding or changing a variable, redeploy.

## Where things live

- `lib/pages/*.jsx` — the content of each page (generated from the design, safe to edit by hand)
- `components/` — navigation, footer, product tabs, contact form, cookie banner
- `lib/site.js` — company details used in the footer, legal pages and search-engine data
- `public/img/` — logo, screenshots and share image. Replace a file with one of the same name to update it.
- `app/icon.png` — browser tab icon
- `app/api/contact/route.js` — contact form endpoint (spam trap, rate limit, Resend)
- `next.config.mjs` — redirects from the old `.html` pages, `/jobs` and `/hosting`, plus security headers
- `app/privacy`, `app/cookies`, `app/terms` — legal pages
