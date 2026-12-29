---
name: krenter-domains
description: >-
  KRenter's domains: krenter.org, www.krenter.org and app.krenter.org, their DNS at Squarespace, Firebase App Hosting custom domains and redirects, canonical URLs, the noreply@krenter.org sender and the /auth/action email links. Use when adding or fixing a domain, subdomain, redirect, DNS record or SSL certificate, or when linking people from the website to the app.
---

# KRenter domains

| Address | What it is | Served by |
|---|---|---|
| `krenter.org` | This website, the main (canonical) address | App Hosting backend `krenter-website`, `us-east4`, project `krenter-prod` |
| `www.krenter.org` | 301 redirect to `krenter.org`, same path | Same backend, a second custom domain set to redirect |
| `app.krenter.org` | The Flutter app in the browser: login, sign-up and everything after it | Firebase Hosting site `krenter-app`, project `krenter-prod`. DNS: CNAME, Host `app`, value `krenter-app.web.app` |

State on 2026-12-28: `krenter.org` and `app.krenter.org` are live. Check with
`dig +short app.krenter.org` before relying on this.

## Rules

- **One main address.** Always write `https://krenter.org/...` (no `www`) in
  links, canonical tags, the sitemap and emails. `www` only redirects; serving
  the same pages on both splits search ranking and sign-in sessions.
- **DNS is at Squarespace Domains.** Its Host field adds `.krenter.org` itself:
  enter `www`, not `www.krenter.org`. A full name there creates
  `www.krenter.org.krenter.org`, which happened with the email DKIM records.
- Copy record values from the Firebase wizard; don't guess them.
- Never remove the `_acme-challenge` CNAMEs (certificate renewal), the
  `firebase1._domainkey` / `firebase2._domainkey` CNAMEs, or the SPF and
  `firebase=krenter-prod` TXT records (email from `noreply@krenter.org`).
- `src/server.ts` `allowedHosts` must list every host the site itself is
  served on.
- This site's administrator login uses the project `krenterkapp`; the mobile app uses
  `krenter-prod` (`src/app/config/app-auth.config.ts`). A session on one is not
  a session on the other.

## Make www work

1. Firebase console, project `krenter-prod` > App Hosting > `krenter-website` >
   View dashboard > Settings > **Add custom domain**.
2. Enter `www.krenter.org`, tick the box to redirect to another domain and
   enter `krenter.org`. Choose 301 (permanent) if asked. Continue to setup.
3. Add the records the wizard shows in Squarespace > Domains > `krenter.org` >
   DNS, using the short Host (`www`, `_acme-challenge.www`, ...).
4. Click **Verify records**. DNS can take up to 24 hours; the certificate
   usually follows within a few hours.
5. Check: `curl -sI https://www.krenter.org/support` gives 301 with
   `location: https://krenter.org/support`.

## Links in account emails

`/auth/action` completes the mobile app's verify-email and reset-password
links. Firebase has one action URL for all its emails. On 2026-12-22 Firebase
refused to change it (`EMAIL_TEMPLATE_UPDATE_NOT_ALLOWED`, a lock on Google's
side), so emails still link to `krenter-prod.firebaseapp.com/__/auth/action`.
Ask Firebase Support to lift it, or send the emails from our own Cloud
Function with a link made by the Admin SDK.

## Sending people to the web app

All links are in `src/app/config/app-links.ts`. The web app keeps its pages
after a `#`: its login page is `https://app.krenter.org/#/login` and its "Get Started"
screens are `https://app.krenter.org/#/onboarding`. Old addresses of
this site (`/login`, `/register`, `/dashboard`, ...) redirect there
(`src/app/config/moved-pages.ts`). What the Flutter app still
needs is in its repo: `.claude/skills/krenter-app-web/SKILL.md`.
